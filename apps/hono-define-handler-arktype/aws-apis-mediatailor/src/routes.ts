import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const LogTypeSchema = type("'AS_RUN'")

export type LogType = typeof LogTypeSchema.infer

export const LogTypesSchema = type(LogTypeSchema).array()

export type LogTypes = typeof LogTypesSchema.infer

export const ConfigureLogsForChannelResponseSchema = type({
  'ChannelName?': type(StringSchema).and(type('unknown').describe('The name of the channel.')),
  'LogTypes?': type(LogTypesSchema).and(type('unknown').describe('The types of logs collected.')),
})

export type ConfigureLogsForChannelResponse = typeof ConfigureLogsForChannelResponseSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ConfigureLogsForPlaybackConfigurationResponseSchema = type({
  PercentEnabled: type(IntegerSchema).and(
    type('unknown').describe(
      'The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account.',
    ),
  ),
  'PlaybackConfigurationName?': type(StringSchema).and(
    type('unknown').describe('The name of the playback configuration.'),
  ),
})

export type ConfigureLogsForPlaybackConfigurationResponse =
  typeof ConfigureLogsForPlaybackConfigurationResponseSchema.infer

export const ChannelStateSchema = type("'RUNNING' | 'STOPPED'")

export type ChannelState = typeof ChannelStateSchema.infer

export const TimestampUnixSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampUnix = typeof TimestampUnixSchema.infer

export const SlateSourceSchema = type({
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the source location where the slate VOD source is stored.',
    ),
  ),
  'VodSourceName?': type(StringSchema).and(
    type('unknown').describe(
      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
    ),
  ),
}).describe('Slate VOD source configuration.')

export type SlateSource = typeof SlateSourceSchema.infer

export const DashPlaylistSettingsSchema = type({
  'ManifestWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
    ),
  ),
  'MinBufferTimeSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Minimum amount of content (measured in seconds) that a player must keep available in the buffer. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
    ),
  ),
  'MinUpdatePeriodSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Minimum amount of time (in seconds) that the player should wait before requesting updates to the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
    ),
  ),
  'SuggestedPresentationDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Amount of time (in seconds) that the player should be from the live point at the end of the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
    ),
  ),
}).describe('Dash manifest configuration parameters.')

export type DashPlaylistSettings = typeof DashPlaylistSettingsSchema.infer

export const HlsPlaylistSettingsSchema = type({
  'ManifestWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
    ),
  ),
}).describe('HLS playlist configuration parameters.')

export type HlsPlaylistSettings = typeof HlsPlaylistSettingsSchema.infer

export const ResponseOutputItemSchema = type({
  'DashPlaylistSettings?': type(DashPlaylistSettingsSchema).and(
    type('unknown').describe('DASH manifest configuration settings.'),
  ),
  'HlsPlaylistSettings?': type(HlsPlaylistSettingsSchema).and(
    type('unknown').describe('HLS manifest configuration settings.'),
  ),
  ManifestName: type(StringSchema).and(
    type('unknown').describe(
      "The name of the manifest for the channel that will appear in the channel output's playback URL.",
    ),
  ),
  PlaybackUrl: type(StringSchema).and(
    type('unknown').describe('The URL used for playback by content players.'),
  ),
  SourceGroup: type(StringSchema).and(
    type('unknown').describe(
      'A string used to associate a package configuration source group with a channel output.',
    ),
  ),
}).describe('The output item response.')

export type ResponseOutputItem = typeof ResponseOutputItemSchema.infer

export const ResponseOutputsSchema = type(ResponseOutputItemSchema).array()

export type ResponseOutputs = typeof ResponseOutputsSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfString = typeof MapOfStringSchema.infer

export const CreateChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) to assign to the channel.'),
  ),
  'ChannelName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the channel.'),
  ),
  'ChannelState?': type(ChannelStateSchema).and(
    type('unknown').describe('Indicates whether the channel is in a running state or not.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the channel was created.'),
  ),
  'FillerSlate?': type(SlateSourceSchema).and(
    type('unknown').describe(
      'Contains information about the slate used to fill gaps between programs in the schedule.',
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the channel was last modified.'),
  ),
  'Outputs?': type(ResponseOutputsSchema).and(
    type('unknown').describe('The output properties to assign to the channel.'),
  ),
  'PlaybackMode?': type(StringSchema).and(
    type('unknown').describe('The playback mode to assign to the channel.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'Tier?': type(StringSchema).and(type('unknown').describe('The tier of the channel.')),
})

export type CreateChannelResponse = typeof CreateChannelResponseSchema.infer

export const RequestOutputItemSchema = type({
  'DashPlaylistSettings?': type(DashPlaylistSettingsSchema).and(
    type('unknown').describe('DASH manifest configuration parameters.'),
  ),
  'HlsPlaylistSettings?': type(HlsPlaylistSettingsSchema).and(
    type('unknown').describe('HLS playlist configuration parameters.'),
  ),
  ManifestName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the manifest for the channel. The name appears in the <code>PlaybackUrl</code>.',
    ),
  ),
  SourceGroup: type(StringSchema).and(
    type('unknown').describe(
      'A string used to match which <code>HttpPackageConfiguration</code> is used for each <code>VodSource</code>.',
    ),
  ),
}).describe('The output configuration for this channel.')

export type RequestOutputItem = typeof RequestOutputItemSchema.infer

export const TypeSchema = type("'DASH' | 'HLS'")

export type Type = typeof TypeSchema.infer

export const HttpPackageConfigurationSchema = type({
  Path: type(StringSchema).and(
    type('unknown').describe(
      'The relative path to the URL for this VOD source. This is combined with <code>SourceLocation::HttpConfiguration::BaseUrl</code> to form a valid URL.',
    ),
  ),
  SourceGroup: type(StringSchema).and(
    type('unknown').describe(
      'The name of the source group. This has to match one of the <code>Channel::Outputs::SourceGroup</code>.',
    ),
  ),
  Type: type(TypeSchema).and(
    type('unknown').describe(
      'The streaming protocol for this package configuration. Supported values are <code>HLS</code> and <code>DASH</code>.',
    ),
  ),
}).describe('The HTTP package configuration properties for the requested VOD source.')

export type HttpPackageConfiguration = typeof HttpPackageConfigurationSchema.infer

export const HttpPackageConfigurationsSchema = type(HttpPackageConfigurationSchema)
  .array()
  .describe("The VOD source's HTTP package configuration settings.")

export type HttpPackageConfigurations = typeof HttpPackageConfigurationsSchema.infer

export const CreateLiveSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN to assign to the live source.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the live source was created.'),
  ),
  'HttpPackageConfigurations?': type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configuration parameters for this live source.',
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the live source was last modified.'),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the live source.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the source location of the live source.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type CreateLiveSourceResponse = typeof CreateLiveSourceResponseSchema.infer

export const OperatorSchema = type("'EQUALS'")

export type Operator = typeof OperatorSchema.infer

export const AvailMatchingCriteriaSchema = type({
  DynamicVariable: type(StringSchema).and(
    type('unknown').describe(
      '<p>The dynamic variable(s) that MediaTailor should use as avail matching criteria. MediaTailor only places the prefetched ads into the avail if the avail matches the criteria defined by the dynamic variable. For information about dynamic variables, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">Using dynamic ad variables</a> in the <i>MediaTailor User Guide</i>.</p> <p>You can include up to 100 dynamic variables.</p>',
    ),
  ),
  Operator: type(OperatorSchema).and(
    type('unknown').describe(
      'For the <code>DynamicVariable</code> specified in <code>AvailMatchingCriteria</code>, the Operator that is used for the comparison.',
    ),
  ),
}).describe(
  "<p>MediaTailor only places (consumes) prefetched ads if the ad break meets the criteria defined by the dynamic variables. This gives you granular control over which ad break to place the prefetched ads into.</p> <p>As an example, let's say that you set <code>DynamicVariable</code> to <code>scte.event_id</code> and <code>Operator</code> to <code>EQUALS</code>, and your playback configuration has an ADS URL of <code>https://my.ads.server.com/path?&amp;podId=[scte.avail_num]&amp;event=[scte.event_id]&amp;duration=[session.avail_duration_secs]</code>. And the prefetch request to the ADS contains these values <code>https://my.ads.server.com/path?&amp;podId=3&amp;event=my-awesome-event&amp;duration=30</code>. MediaTailor will only insert the prefetched ads into the ad break if has a SCTE marker with an event id of <code>my-awesome-event</code>, since it must match the event id that MediaTailor uses to query the ADS.</p> <p>You can specify up to five <code>AvailMatchingCriteria</code>. If you specify multiple <code>AvailMatchingCriteria</code>, MediaTailor combines them to match using a logical <code>AND</code>. You can model logical <code>OR</code> combinations by creating multiple prefetch schedules.</p>",
)

export type AvailMatchingCriteria = typeof AvailMatchingCriteriaSchema.infer

export const ListOfAvailMatchingCriteriaSchema = type(AvailMatchingCriteriaSchema).array()

export type ListOfAvailMatchingCriteria = typeof ListOfAvailMatchingCriteriaSchema.infer

export const PrefetchConsumptionSchema = type({
  'AvailMatchingCriteria?': type(ListOfAvailMatchingCriteriaSchema).and(
    type('unknown').describe(
      'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
    ),
  ),
  EndTime: type(TimestampUnixSchema).and(
    type('unknown').describe(
      "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
    ),
  ),
  'StartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
    ),
  ),
}).describe(
  'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
)

export type PrefetchConsumption = typeof PrefetchConsumptionSchema.infer

export const PrefetchRetrievalSchema = type({
  'DynamicVariables?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
    ),
  ),
  EndTime: type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
    ),
  ),
  'StartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
    ),
  ),
}).describe(
  'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
)

export type PrefetchRetrieval = typeof PrefetchRetrievalSchema.infer

export const CreatePrefetchScheduleResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN to assign to the prefetch schedule.'),
  ),
  'Consumption?': type(PrefetchConsumptionSchema).and(
    type('unknown').describe(
      "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the prefetch schedule.'),
  ),
  'PlaybackConfigurationName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the playback configuration.'),
  ),
  'Retrieval?': type(PrefetchRetrievalSchema).and(
    type('unknown').describe(
      'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
    ),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
    ),
  ),
})

export type CreatePrefetchScheduleResponse = typeof CreatePrefetchScheduleResponseSchema.infer

export const MessageTypeSchema = type("'SPLICE_INSERT' | 'TIME_SIGNAL'")

export type MessageType = typeof MessageTypeSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const SpliceInsertMessageSchema = type({
  'AvailNum?': type(IntegerSchema).and(
    type('unknown').describe(
      'This is written to <code>splice_insert.avail_num</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
    ),
  ),
  'AvailsExpected?': type(IntegerSchema).and(
    type('unknown').describe(
      'This is written to <code>splice_insert.avails_expected</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
    ),
  ),
  'SpliceEventId?': type(IntegerSchema).and(
    type('unknown').describe(
      'This is written to <code>splice_insert.splice_event_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>1</code>.',
    ),
  ),
  'UniqueProgramId?': type(IntegerSchema).and(
    type('unknown').describe(
      'This is written to <code>splice_insert.unique_program_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
    ),
  ),
}).describe('Splice insert message configuration.')

export type SpliceInsertMessage = typeof SpliceInsertMessageSchema.infer

export const Integer2Schema = type('number.integer')

export type Integer2 = typeof Integer2Schema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const SegmentationDescriptorSchema = type({
  'SegmentNum?': type(Integer2Schema).and(
    type('unknown').describe(
      'The segment number to assign to the <code>segmentation_descriptor.segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
    ),
  ),
  'SegmentationEventId?': type(Integer2Schema).and(
    type('unknown').describe(
      'The Event Identifier to assign to the <code>segmentation_descriptor.segmentation_event_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The default value is 1.',
    ),
  ),
  'SegmentationTypeId?': type(Integer2Schema).and(
    type('unknown').describe(
      'The Type Identifier to assign to the <code>segmentation_descriptor.segmentation_type_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 48.',
    ),
  ),
  'SegmentationUpid?': type(String2Schema).and(
    type('unknown').describe(
      'The Upid to assign to the <code>segmentation_descriptor.segmentation_upid</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The value must be a hexadecimal string containing only the characters 0 though 9 and A through F. The default value is "" (an empty string).',
    ),
  ),
  'SegmentationUpidType?': type(Integer2Schema).and(
    type('unknown').describe(
      'The Upid Type to assign to the <code>segmentation_descriptor.segmentation_upid_type</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 14.',
    ),
  ),
  'SegmentsExpected?': type(Integer2Schema).and(
    type('unknown').describe(
      'The number of segments expected, which is assigned to the <code>segmentation_descriptor.segments_expectedS</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
    ),
  ),
  'SubSegmentNum?': type(Integer2Schema).and(
    type('unknown').describe(
      'The sub-segment number to assign to the <code>segmentation_descriptor.sub_segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The defualt value is null.',
    ),
  ),
  'SubSegmentsExpected?': type(Integer2Schema).and(
    type('unknown').describe(
      'The number of sub-segments expected, which is assigned to the <code>segmentation_descriptor.sub_segments_expected</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is null.',
    ),
  ),
}).describe(
  "<p>The <code>segmentation_descriptor</code> message can contain advanced metadata fields, like content identifiers, to convey a wide range of information about the ad break. MediaTailor writes the ad metadata in the egress manifest as part of the <code>EXT-X-DATERANGE</code> or <code>EventStream</code> ad marker's SCTE-35 data.</p> <p> <code>segmentation_descriptor</code> messages must be sent with the <code>time_signal</code> message type.</p> <p>See the <code>segmentation_descriptor()</code> table of the 2022 SCTE-35 specification for more information.</p>",
)

export type SegmentationDescriptor = typeof SegmentationDescriptorSchema.infer

export const SegmentationDescriptorListSchema = type(SegmentationDescriptorSchema).array()

export type SegmentationDescriptorList = typeof SegmentationDescriptorListSchema.infer

export const TimeSignalMessageSchema = type({
  'SegmentationDescriptors?': type(SegmentationDescriptorListSchema).and(
    type('unknown').describe(
      'The configurations for the SCTE-35 <code>segmentation_descriptor</code> message(s) sent with the <code>time_signal</code> message.',
    ),
  ),
}).describe(
  '<p>The SCTE-35 <code>time_signal</code> message can be sent with one or more <code>segmentation_descriptor</code> messages. A <code>time_signal</code> message can be sent only if a single <code>segmentation_descriptor</code> message is sent.</p> <p>The <code>time_signal</code> message contains only the <code>splice_time</code> field which is constructed using a given presentation timestamp. When sending a <code>time_signal</code> message, the <code>splice_command_type</code> field in the <code>splice_info_section</code> message is set to 6 (0x06).</p> <p>See the <code>time_signal()</code> table of the 2022 SCTE-35 specification for more information.</p>',
)

export type TimeSignalMessage = typeof TimeSignalMessageSchema.infer

export const AdBreakSchema = type({
  'MessageType?': type(MessageTypeSchema).and(
    type('unknown').describe(
      'The SCTE-35 ad insertion type. Accepted value: <code>SPLICE_INSERT</code>, <code>TIME_SIGNAL</code>.',
    ),
  ),
  'OffsetMillis?': type(LongSchema).and(
    type('unknown').describe(
      'How long (in milliseconds) after the beginning of the program that an ad starts. This value must fall within 100ms of a segment boundary, otherwise the ad break will be skipped.',
    ),
  ),
  'Slate?': type(SlateSourceSchema).and(type('unknown').describe('Ad break slate configuration.')),
  'SpliceInsertMessage?': type(SpliceInsertMessageSchema).and(
    type('unknown').describe(
      'This defines the SCTE-35 <code>splice_insert()</code> message inserted around the ad. For information about using <code>splice_insert()</code>, see the SCTE-35 specficiaiton, section 9.7.3.1.',
    ),
  ),
  'TimeSignalMessage?': type(TimeSignalMessageSchema).and(
    type('unknown').describe(
      "<p>Defines the SCTE-35 <code>time_signal</code> message inserted around the ad.</p> <p>Programs on a channel's schedule can be configured with one or more ad breaks. You can attach a <code>splice_insert</code> SCTE-35 message to the ad break. This message provides basic metadata about the ad break.</p> <p>See section 9.7.4 of the 2022 SCTE-35 specification for more information.</p>",
    ),
  ),
}).describe('Ad break configuration parameters.')

export type AdBreak = typeof AdBreakSchema.infer

export const ListOfAdBreakSchema = type(AdBreakSchema).array()

export type ListOfAdBreak = typeof ListOfAdBreakSchema.infer

export const ClipRangeSchema = type({
  EndOffsetMillis: type(LongSchema).and(
    type('unknown').describe(
      'The end offset of the clip range, in milliseconds, starting from the beginning of the VOD source associated with the program.',
    ),
  ),
}).describe('Clip range configuration for the VOD source associated with the program.')

export type ClipRange = typeof ClipRangeSchema.infer

export const CreateProgramResponseSchema = type({
  'AdBreaks?': type(ListOfAdBreakSchema).and(
    type('unknown').describe('The ad break configuration settings.'),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN to assign to the program.')),
  'ChannelName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the channel for this program.'),
  ),
  'ClipRange?': type(ClipRangeSchema).and(
    type('unknown').describe('The clip range configuration settings.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the program was created.'),
  ),
  'DurationMillis?': type(LongSchema).and(
    type('unknown').describe('The duration of the live program in milliseconds.'),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the LiveSource for this Program.'),
  ),
  'ProgramName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to this program.'),
  ),
  'ScheduledStartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The scheduled start time for this Program.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the source location for this program.'),
  ),
  'VodSourceName?': type(StringSchema).and(
    type('unknown').describe("The name that's used to refer to a VOD source."),
  ),
})

export type CreateProgramResponse = typeof CreateProgramResponseSchema.infer

export const RelativePositionSchema = type("'BEFORE_PROGRAM' | 'AFTER_PROGRAM'")

export type RelativePosition = typeof RelativePositionSchema.infer

export const TransitionSchema = type({
  'DurationMillis?': type(LongSchema).and(
    type('unknown').describe('The duration of the live program in seconds.'),
  ),
  RelativePosition: type(RelativePositionSchema).and(
    type('unknown').describe(
      'The position where this program will be inserted relative to the <code>RelativePosition</code>.',
    ),
  ),
  'RelativeProgram?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the program that this program will be inserted next to, as defined by <code>RelativePosition</code>.',
    ),
  ),
  'ScheduledStartTimeMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The date and time that the program is scheduled to start, in epoch milliseconds.',
    ),
  ),
  Type: type(StringSchema).and(
    type('unknown').describe(
      '<p>Defines when the program plays in the schedule. You can set the value to <code>ABSOLUTE</code> or <code>RELATIVE</code>.</p> <p> <code>ABSOLUTE</code> - The program plays at a specific wall clock time. This setting can only be used for channels using the <code>LINEAR</code> <code>PlaybackMode</code>.</p> <p>Note the following considerations when using <code>ABSOLUTE</code> transitions:</p> <p>If the preceding program in the schedule has a duration that extends past the wall clock time, MediaTailor truncates the preceding program on a common segment boundary.</p> <p>If there are gaps in playback, MediaTailor plays the <code>FillerSlate</code> you configured for your linear channel.</p> <p> <code>RELATIVE</code> - The program is inserted into the schedule either before or after a program that you specify via <code>RelativePosition</code>.</p>',
    ),
  ),
}).describe('Program transition configuration.')

export type Transition = typeof TransitionSchema.infer

export const AccessTypeSchema = type("'S3_SIGV4' | 'SECRETS_MANAGER_ACCESS_TOKEN'")

export type AccessType = typeof AccessTypeSchema.infer

export const SecretsManagerAccessTokenConfigurationSchema = type({
  'HeaderName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the HTTP header used to supply the access token in requests to the source location.',
    ),
  ),
  'SecretArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that contains the access token.',
    ),
  ),
  'SecretStringKey?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS Secrets Manager <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html#SecretsManager-CreateSecret-request-SecretString.html">SecretString</a> key associated with the access token. MediaTailor uses the key to look up SecretString key and value pair containing the access token.',
    ),
  ),
}).describe(
  'AWS Secrets Manager access token configuration parameters. For information about Secrets Manager access token authentication, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-access-configuration-access-token.html">Working with AWS Secrets Manager access token authentication</a>.',
)

export type SecretsManagerAccessTokenConfiguration =
  typeof SecretsManagerAccessTokenConfigurationSchema.infer

export const AccessConfigurationSchema = type({
  'AccessType?': type(AccessTypeSchema).and(
    type('unknown').describe(
      '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
    ),
  ),
  'SecretsManagerAccessTokenConfiguration?': type(SecretsManagerAccessTokenConfigurationSchema).and(
    type('unknown').describe('AWS Secrets Manager access token configuration parameters.'),
  ),
}).describe('Access configuration parameters.')

export type AccessConfiguration = typeof AccessConfigurationSchema.infer

export const DefaultSegmentDeliveryConfigurationSchema = type({
  'BaseUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
    ),
  ),
}).describe(
  "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
)

export type DefaultSegmentDeliveryConfiguration =
  typeof DefaultSegmentDeliveryConfigurationSchema.infer

export const HttpConfigurationSchema = type({
  BaseUrl: type(StringSchema).and(
    type('unknown').describe(
      'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
    ),
  ),
}).describe('The HTTP configuration for the source location.')

export type HttpConfiguration = typeof HttpConfigurationSchema.infer

export const SegmentDeliveryConfigurationSchema = type({
  'BaseUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The base URL of the host or path of the segment delivery server that you're using to serve segments. This is typically a content delivery network (CDN). The URL can be absolute or relative. To use an absolute URL include the protocol, such as <code>https://example.com/some/path</code>. To use a relative URL specify the relative path, such as <code>/some/path*</code>.",
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'A unique identifier used to distinguish between multiple segment delivery configurations in a source location.',
    ),
  ),
}).describe('The segment delivery configuration settings.')

export type SegmentDeliveryConfiguration = typeof SegmentDeliveryConfigurationSchema.infer

export const ListOfSegmentDeliveryConfigurationSchema = type(
  SegmentDeliveryConfigurationSchema,
).array()

export type ListOfSegmentDeliveryConfiguration =
  typeof ListOfSegmentDeliveryConfigurationSchema.infer

export const CreateSourceLocationResponseSchema = type({
  'AccessConfiguration?': type(AccessConfigurationSchema).and(
    type('unknown').describe(
      'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
    ),
  ),
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN to assign to the source location.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the source location was created.'),
  ),
  'DefaultSegmentDeliveryConfiguration?': type(DefaultSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe('The optional configuration for the server that serves segments.'),
  ),
  'HttpConfiguration?': type(HttpConfigurationSchema).and(
    type('unknown').describe("The source's HTTP package configurations."),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the source location was last modified.'),
  ),
  'SegmentDeliveryConfigurations?': type(ListOfSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
    ),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the source location.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type CreateSourceLocationResponse = typeof CreateSourceLocationResponseSchema.infer

export const CreateVodSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN to assign to this VOD source.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the VOD source was created.'),
  ),
  'HttpPackageConfigurations?': type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configuration parameters for this VOD source.',
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the VOD source was last modified.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the source location for this VOD source.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'VodSourceName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the VOD source.'),
  ),
})

export type CreateVodSourceResponse = typeof CreateVodSourceResponseSchema.infer

export const DeleteChannelResponseSchema = type({})

export type DeleteChannelResponse = typeof DeleteChannelResponseSchema.infer

export const DeleteChannelPolicyResponseSchema = type({})

export type DeleteChannelPolicyResponse = typeof DeleteChannelPolicyResponseSchema.infer

export const DeleteLiveSourceResponseSchema = type({})

export type DeleteLiveSourceResponse = typeof DeleteLiveSourceResponseSchema.infer

export const DeletePlaybackConfigurationResponseSchema = type({})

export type DeletePlaybackConfigurationResponse =
  typeof DeletePlaybackConfigurationResponseSchema.infer

export const DeletePrefetchScheduleResponseSchema = type({})

export type DeletePrefetchScheduleResponse = typeof DeletePrefetchScheduleResponseSchema.infer

export const DeleteProgramResponseSchema = type({})

export type DeleteProgramResponse = typeof DeleteProgramResponseSchema.infer

export const DeleteSourceLocationResponseSchema = type({})

export type DeleteSourceLocationResponse = typeof DeleteSourceLocationResponseSchema.infer

export const DeleteVodSourceResponseSchema = type({})

export type DeleteVodSourceResponse = typeof DeleteVodSourceResponseSchema.infer

export const LogConfigurationForChannelSchema = type({
  'LogTypes?': type(LogTypesSchema).and(type('unknown').describe('The log types.')),
}).describe('The log configuration for the channel.')

export type LogConfigurationForChannel = typeof LogConfigurationForChannelSchema.infer

export const DescribeChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the channel.')),
  'ChannelName?': type(StringSchema).and(type('unknown').describe('The name of the channel.')),
  'ChannelState?': type(ChannelStateSchema).and(
    type('unknown').describe('Indicates whether the channel is in a running state or not.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the channel was created.'),
  ),
  'FillerSlate?': type(SlateSourceSchema).and(
    type('unknown').describe(
      'Contains information about the slate used to fill gaps between programs in the schedule.',
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the channel was last modified.'),
  ),
  LogConfiguration: type(LogConfigurationForChannelSchema).and(
    type('unknown').describe('The log configuration for the channel.'),
  ),
  'Outputs?': type(ResponseOutputsSchema).and(
    type('unknown').describe("The channel's output properties."),
  ),
  'PlaybackMode?': type(StringSchema).and(type('unknown').describe("The channel's playback mode.")),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'Tier?': type(StringSchema).and(type('unknown').describe("The channel's tier.")),
})

export type DescribeChannelResponse = typeof DescribeChannelResponseSchema.infer

export const DescribeLiveSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the live source.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the live source was created.'),
  ),
  'HttpPackageConfigurations?': type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe('The HTTP package configurations.'),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the live source was modified.'),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the live source.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name of the source location associated with the live source.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type DescribeLiveSourceResponse = typeof DescribeLiveSourceResponseSchema.infer

export const Long2Schema = type('number.integer')

export type Long2 = typeof Long2Schema.infer

export const DescribeProgramResponseSchema = type({
  'AdBreaks?': type(ListOfAdBreakSchema).and(
    type('unknown').describe('The ad break configuration settings.'),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the program.')),
  'ChannelName?': type(StringSchema).and(
    type('unknown').describe('The name of the channel that the program belongs to.'),
  ),
  'ClipRange?': type(ClipRangeSchema).and(
    type('unknown').describe('The clip range configuration settings.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the program was created.'),
  ),
  'DurationMillis?': type(Long2Schema).and(
    type('unknown').describe('The duration of the live program in milliseconds.'),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the LiveSource for this Program.'),
  ),
  'ProgramName?': type(StringSchema).and(type('unknown').describe('The name of the program.')),
  'ScheduledStartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The date and time that the program is scheduled to start in ISO 8601 format and Coordinated Universal Time (UTC). For example, the value 2021-03-27T17:48:16.751Z represents March 27, 2021 at 17:48:16.751 UTC.',
    ),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The source location name.'),
  ),
  'VodSourceName?': type(StringSchema).and(
    type('unknown').describe("The name that's used to refer to a VOD source."),
  ),
})

export type DescribeProgramResponse = typeof DescribeProgramResponseSchema.infer

export const DescribeSourceLocationResponseSchema = type({
  'AccessConfiguration?': type(AccessConfigurationSchema).and(
    type('unknown').describe('The access configuration for the source location.'),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the source location.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the source location was created.'),
  ),
  'DefaultSegmentDeliveryConfiguration?': type(DefaultSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe('The default segment delivery configuration settings.'),
  ),
  'HttpConfiguration?': type(HttpConfigurationSchema).and(
    type('unknown').describe('The HTTP package configuration settings for the source location.'),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp that indicates when the source location was last modified.',
    ),
  ),
  'SegmentDeliveryConfigurations?': type(ListOfSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'A list of the segment delivery configurations associated with this resource.',
    ),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name of the source location.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type DescribeSourceLocationResponse = typeof DescribeSourceLocationResponseSchema.infer

export const DescribeVodSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the VOD source.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the VOD source was created.'),
  ),
  'HttpPackageConfigurations?': type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe('The HTTP package configurations.'),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The last modified time of the VOD source.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name of the source location associated with the VOD source.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'VodSourceName?': type(StringSchema).and(type('unknown').describe('The name of the VOD source.')),
})

export type DescribeVodSourceResponse = typeof DescribeVodSourceResponseSchema.infer

export const GetChannelPolicyResponseSchema = type({
  'Policy?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM policy for the channel. IAM policies are used to control access to your channel.',
    ),
  ),
})

export type GetChannelPolicyResponse = typeof GetChannelPolicyResponseSchema.infer

export const ScheduleAdBreakSchema = type({
  'ApproximateDurationSeconds?': type(LongSchema).and(
    type('unknown').describe('The approximate duration of the ad break, in seconds.'),
  ),
  'ApproximateStartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The approximate time that the ad will start playing.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the source location containing the VOD source used for the ad break.',
    ),
  ),
  'VodSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the VOD source used for the ad break.'),
  ),
}).describe("The schedule's ad break properties.")

export type ScheduleAdBreak = typeof ScheduleAdBreakSchema.infer

export const ListOfScheduleAdBreakSchema = type(ScheduleAdBreakSchema).array()

export type ListOfScheduleAdBreak = typeof ListOfScheduleAdBreakSchema.infer

export const ScheduleEntryTypeSchema = type("'PROGRAM' | 'FILLER_SLATE'")

export type ScheduleEntryType = typeof ScheduleEntryTypeSchema.infer

export const ScheduleEntrySchema = type({
  'ApproximateDurationSeconds?': type(LongSchema).and(
    type('unknown').describe('The approximate duration of this program, in seconds.'),
  ),
  'ApproximateStartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The approximate time that the program will start playing.'),
  ),
  Arn: type(StringSchema).and(type('unknown').describe('The ARN of the program.')),
  ChannelName: type(StringSchema).and(
    type('unknown').describe('The name of the channel that uses this schedule.'),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the live source used for the program.'),
  ),
  ProgramName: type(StringSchema).and(type('unknown').describe('The name of the program.')),
  'ScheduleAdBreaks?': type(ListOfScheduleAdBreakSchema).and(
    type('unknown').describe("The schedule's ad break properties."),
  ),
  'ScheduleEntryType?': type(ScheduleEntryTypeSchema).and(
    type('unknown').describe('The type of schedule entry.'),
  ),
  SourceLocationName: type(StringSchema).and(
    type('unknown').describe('The name of the source location.'),
  ),
  'VodSourceName?': type(StringSchema).and(type('unknown').describe('The name of the VOD source.')),
}).describe('The properties for a schedule.')

export type ScheduleEntry = typeof ScheduleEntrySchema.infer

export const ListOfScheduleEntrySchema = type(ScheduleEntrySchema).array()

export type ListOfScheduleEntry = typeof ListOfScheduleEntrySchema.infer

export const GetChannelScheduleResponseSchema = type({
  'Items?': type(ListOfScheduleEntrySchema).and(
    type('unknown').describe('A list of schedule entries for the channel.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type GetChannelScheduleResponse = typeof GetChannelScheduleResponseSchema.infer

export const ModeSchema = type("'OFF' | 'BEHIND_LIVE_EDGE'")

export type Mode = typeof ModeSchema.infer

export const AvailSuppressionSchema = type({
  'Mode?': type(ModeSchema).and(
    type('unknown').describe(
      "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
    ),
  ),
}).describe(
  'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
)

export type AvailSuppression = typeof AvailSuppressionSchema.infer

export const BumperSchema = type({
  'EndUrl?': type(StringSchema).and(type('unknown').describe('The URL for the end bumper asset.')),
  'StartUrl?': type(StringSchema).and(
    type('unknown').describe('The URL for the start bumper asset.'),
  ),
}).describe(
  'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
)

export type Bumper = typeof BumperSchema.infer

export const CdnConfigurationSchema = type({
  'AdSegmentUrlPrefix?': type(StringSchema).and(
    type('unknown').describe(
      "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
    ),
  ),
  'ContentSegmentUrlPrefix?': type(StringSchema).and(
    type('unknown').describe(
      "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
    ),
  ),
}).describe(
  'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
)

export type CdnConfiguration = typeof CdnConfigurationSchema.infer

export const ConfigurationAliasesResponseSchema = type({ '[string]': MapOfStringSchema }).describe(
  'The predefined aliases for dynamic variables.',
)

export type ConfigurationAliasesResponse = typeof ConfigurationAliasesResponseSchema.infer

export const OriginManifestTypeSchema = type("'SINGLE_PERIOD' | 'MULTI_PERIOD'")

export type OriginManifestType = typeof OriginManifestTypeSchema.infer

export const DashConfigurationSchema = type({
  'ManifestEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The URL generated by MediaTailor to initiate a playback session. The session uses server-side reporting. This setting is ignored in PUT operations.',
    ),
  ),
  'MpdLocation?': type(StringSchema).and(
    type('unknown').describe(
      "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
    ),
  ),
  'OriginManifestType?': type(OriginManifestTypeSchema).and(
    type('unknown').describe(
      'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
    ),
  ),
}).describe('The configuration for DASH content.')

export type DashConfiguration = typeof DashConfigurationSchema.infer

export const HlsConfigurationSchema = type({
  'ManifestEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The URL that is used to initiate a playback session for devices that support Apple HLS. The session uses server-side reporting.',
    ),
  ),
}).describe('The configuration for HLS content.')

export type HlsConfiguration = typeof HlsConfigurationSchema.infer

export const LivePreRollConfigurationSchema = type({
  'AdDecisionServerUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
    ),
  ),
  'MaxDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
    ),
  ),
}).describe('The configuration for pre-roll ad insertion.')

export type LivePreRollConfiguration = typeof LivePreRollConfigurationSchema.infer

export const LogConfigurationSchema = type({
  PercentEnabled: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and <code>percentEnabled</code> is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
    ),
  ),
}).describe('Returns Amazon CloudWatch log settings for a playback configuration.')

export type LogConfiguration = typeof LogConfigurationSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const AdMarkerPassthroughSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Enables ad marker passthrough for your configuration.'),
  ),
}).describe(
  '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
)

export type AdMarkerPassthrough = typeof AdMarkerPassthroughSchema.infer

export const ManifestProcessingRulesSchema = type({
  'AdMarkerPassthrough?': type(AdMarkerPassthroughSchema).and(
    type('unknown').describe(
      '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
    ),
  ),
}).describe(
  'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
)

export type ManifestProcessingRules = typeof ManifestProcessingRulesSchema.infer

export const IntegerMin1Schema = type('number.integer >= 1')

export type IntegerMin1 = typeof IntegerMin1Schema.infer

export const GetPlaybackConfigurationResponseSchema = type({
  'AdDecisionServerUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
    ),
  ),
  'AvailSuppression?': type(AvailSuppressionSchema).and(
    type('unknown').describe(
      'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
    ),
  ),
  'Bumper?': type(BumperSchema).and(
    type('unknown').describe(
      'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
    ),
  ),
  'CdnConfiguration?': type(CdnConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
    ),
  ),
  'ConfigurationAliases?': type(ConfigurationAliasesResponseSchema).and(
    type('unknown').describe(
      'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
    ),
  ),
  'DashConfiguration?': type(DashConfigurationSchema).and(
    type('unknown').describe('The configuration for DASH content.'),
  ),
  'HlsConfiguration?': type(HlsConfigurationSchema).and(
    type('unknown').describe('The configuration for HLS content.'),
  ),
  'LivePreRollConfiguration?': type(LivePreRollConfigurationSchema).and(
    type('unknown').describe('The configuration for pre-roll ad insertion.'),
  ),
  'LogConfiguration?': type(LogConfigurationSchema).and(
    type('unknown').describe('The Amazon CloudWatch log settings for a playback configuration.'),
  ),
  'ManifestProcessingRules?': type(ManifestProcessingRulesSchema).and(
    type('unknown').describe(
      'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The identifier for the playback configuration.'),
  ),
  'PersonalizationThresholdSeconds?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
    ),
  ),
  'PlaybackConfigurationArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the playback configuration.'),
  ),
  'PlaybackEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor. This session will use server-side reporting.',
    ),
  ),
  'SessionInitializationEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The URL that the player uses to initialize a session that uses client-side reporting.',
    ),
  ),
  'SlateAdUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'TranscodeProfileName?': type(StringSchema).and(
    type('unknown').describe(
      'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
    ),
  ),
  'VideoContentSourceUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
    ),
  ),
})

export type GetPlaybackConfigurationResponse = typeof GetPlaybackConfigurationResponseSchema.infer

export const GetPrefetchScheduleResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the prefetch schedule.'),
  ),
  'Consumption?': type(PrefetchConsumptionSchema).and(
    type('unknown').describe(
      'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
    ),
  ),
  'PlaybackConfigurationName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the playback configuration to create the prefetch schedule for.',
    ),
  ),
  'Retrieval?': type(PrefetchRetrievalSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
    ),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
    ),
  ),
})

export type GetPrefetchScheduleResponse = typeof GetPrefetchScheduleResponseSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const AlertSchema = type({
  AlertCode: type(StringSchema).and(
    type('unknown').describe('The code for the alert. For example, <code>NOT_PROCESSED</code>.'),
  ),
  AlertMessage: type(StringSchema).and(
    type('unknown').describe(
      'If an alert is generated for a resource, an explanation of the reason for the alert.',
    ),
  ),
  LastModifiedTime: type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp when the alert was last modified.'),
  ),
  RelatedResourceArns: type(ListOfStringSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARNs) related to this alert.'),
  ),
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
}).describe('Alert configuration parameters.')

export type Alert = typeof AlertSchema.infer

export const ListOfAlertSchema = type(AlertSchema).array()

export type ListOfAlert = typeof ListOfAlertSchema.infer

export const ListAlertsResponseSchema = type({
  'Items?': type(ListOfAlertSchema).and(
    type('unknown').describe('A list of alerts that are associated with this resource.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type ListAlertsResponse = typeof ListAlertsResponseSchema.infer

export const ChannelSchema = type({
  Arn: type(StringSchema).and(type('unknown').describe('The ARN of the channel.')),
  ChannelName: type(StringSchema).and(type('unknown').describe('The name of the channel.')),
  ChannelState: type(StringSchema).and(
    type('unknown').describe('Returns the state whether the channel is running or not.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the channel was created.'),
  ),
  'FillerSlate?': type(SlateSourceSchema).and(
    type('unknown').describe(
      "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the channel was last modified.'),
  ),
  LogConfiguration: type(LogConfigurationForChannelSchema).and(
    type('unknown').describe('The log configuration.'),
  ),
  Outputs: type(ResponseOutputsSchema).and(
    type('unknown').describe("The channel's output properties."),
  ),
  PlaybackMode: type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  Tier: type(StringSchema).and(
    type('unknown').describe(
      'The tier for this channel. STANDARD tier channels can contain live programs.',
    ),
  ),
}).describe(
  'The configuration parameters for a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
)

export type Channel = typeof ChannelSchema.infer

export const ListOfChannelSchema = type(ChannelSchema).array()

export type ListOfChannel = typeof ListOfChannelSchema.infer

export const ListChannelsResponseSchema = type({
  'Items?': type(ListOfChannelSchema).and(
    type('unknown').describe('A list of channels that are associated with this account.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const LiveSourceSchema = type({
  Arn: type(StringSchema).and(type('unknown').describe('The ARN for the live source.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the live source was created.'),
  ),
  HttpPackageConfigurations: type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe('The HTTP package configurations for the live source.'),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp that indicates when the live source was last modified.',
    ),
  ),
  LiveSourceName: type(StringSchema).and(
    type('unknown').describe("The name that's used to refer to a live source."),
  ),
  SourceLocationName: type(StringSchema).and(
    type('unknown').describe('The name of the source location.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
}).describe('Live source configuration parameters.')

export type LiveSource = typeof LiveSourceSchema.infer

export const ListOfLiveSourceSchema = type(LiveSourceSchema).array()

export type ListOfLiveSource = typeof ListOfLiveSourceSchema.infer

export const ListLiveSourcesResponseSchema = type({
  'Items?': type(ListOfLiveSourceSchema).and(type('unknown').describe('Lists the live sources.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type ListLiveSourcesResponse = typeof ListLiveSourcesResponseSchema.infer

export const PlaybackConfigurationSchema = type({
  'AdDecisionServerUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
    ),
  ),
  'AvailSuppression?': type(AvailSuppressionSchema).and(
    type('unknown').describe(
      'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
    ),
  ),
  'Bumper?': type(BumperSchema).and(
    type('unknown').describe(
      'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
    ),
  ),
  'CdnConfiguration?': type(CdnConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
    ),
  ),
  'ConfigurationAliases?': type(ConfigurationAliasesResponseSchema).and(
    type('unknown').describe(
      'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
    ),
  ),
  'DashConfiguration?': type(DashConfigurationSchema).and(
    type('unknown').describe('The configuration for a DASH source.'),
  ),
  'HlsConfiguration?': type(HlsConfigurationSchema).and(
    type('unknown').describe('The configuration for HLS content.'),
  ),
  'LivePreRollConfiguration?': type(LivePreRollConfigurationSchema).and(
    type('unknown').describe('The configuration for pre-roll ad insertion.'),
  ),
  'LogConfiguration?': type(LogConfigurationSchema).and(
    type('unknown').describe('The Amazon CloudWatch log settings for a playback configuration.'),
  ),
  'ManifestProcessingRules?': type(ManifestProcessingRulesSchema).and(
    type('unknown').describe(
      'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The identifier for the playback configuration.'),
  ),
  'PersonalizationThresholdSeconds?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
    ),
  ),
  'PlaybackConfigurationArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the playback configuration.'),
  ),
  'PlaybackEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor.',
    ),
  ),
  'SessionInitializationEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The URL that the player uses to initialize a session that uses client-side reporting.',
    ),
  ),
  'SlateAdUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The URL for a video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'TranscodeProfileName?': type(StringSchema).and(
    type('unknown').describe(
      'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
    ),
  ),
  'VideoContentSourceUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
    ),
  ),
}).describe(
  'A playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
)

export type PlaybackConfiguration = typeof PlaybackConfigurationSchema.infer

export const ListOfPlaybackConfigurationSchema = type(PlaybackConfigurationSchema).array()

export type ListOfPlaybackConfiguration = typeof ListOfPlaybackConfigurationSchema.infer

export const ListPlaybackConfigurationsResponseSchema = type({
  'Items?': type(ListOfPlaybackConfigurationSchema).and(
    type('unknown').describe(
      'Array of playback configurations. This might be all the available configurations or a subset, depending on the settings that you provide and the total number of configurations stored.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the GET list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type ListPlaybackConfigurationsResponse =
  typeof ListPlaybackConfigurationsResponseSchema.infer

export const PrefetchScheduleSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the prefetch schedule.'),
  ),
  Consumption: type(PrefetchConsumptionSchema).and(
    type('unknown').describe(
      'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
    ),
  ),
  PlaybackConfigurationName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the playback configuration to create the prefetch schedule for.',
    ),
  ),
  Retrieval: type(PrefetchRetrievalSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
    ),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
    ),
  ),
}).describe(
  'A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
)

export type PrefetchSchedule = typeof PrefetchScheduleSchema.infer

export const ListOfPrefetchScheduleSchema = type(PrefetchScheduleSchema).array()

export type ListOfPrefetchSchedule = typeof ListOfPrefetchScheduleSchema.infer

export const ListPrefetchSchedulesResponseSchema = type({
  'Items?': type(ListOfPrefetchScheduleSchema).and(
    type('unknown').describe(
      "Lists the prefetch schedules. An empty <code>Items</code> list doesn't mean there aren't more items to fetch, just that that page was empty.",
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type ListPrefetchSchedulesResponse = typeof ListPrefetchSchedulesResponseSchema.infer

export const SourceLocationSchema = type({
  'AccessConfiguration?': type(AccessConfigurationSchema).and(
    type('unknown').describe('The access configuration for the source location.'),
  ),
  Arn: type(StringSchema).and(type('unknown').describe('The ARN of the SourceLocation.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the source location was created.'),
  ),
  'DefaultSegmentDeliveryConfiguration?': type(DefaultSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe('The default segment delivery configuration.'),
  ),
  HttpConfiguration: type(HttpConfigurationSchema).and(
    type('unknown').describe('The HTTP configuration for the source location.'),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp that indicates when the source location was last modified.',
    ),
  ),
  'SegmentDeliveryConfigurations?': type(ListOfSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe('The segment delivery configurations for the source location.'),
  ),
  SourceLocationName: type(StringSchema).and(
    type('unknown').describe('The name of the source location.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
}).describe(
  'A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
)

export type SourceLocation = typeof SourceLocationSchema.infer

export const ListOfSourceLocationSchema = type(SourceLocationSchema).array()

export type ListOfSourceLocation = typeof ListOfSourceLocationSchema.infer

export const ListSourceLocationsResponseSchema = type({
  'Items?': type(ListOfSourceLocationSchema).and(
    type('unknown').describe('A list of source locations.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type ListSourceLocationsResponse = typeof ListSourceLocationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const VodSourceSchema = type({
  Arn: type(StringSchema).and(type('unknown').describe('The ARN for the VOD source.')),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the VOD source was created.'),
  ),
  HttpPackageConfigurations: type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe('The HTTP package configurations for the VOD source.'),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the VOD source was last modified.'),
  ),
  SourceLocationName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the source location that the VOD source is associated with.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  VodSourceName: type(StringSchema).and(type('unknown').describe('The name of the VOD source.')),
}).describe('VOD source configuration parameters.')

export type VodSource = typeof VodSourceSchema.infer

export const ListOfVodSourceSchema = type(VodSourceSchema).array()

export type ListOfVodSource = typeof ListOfVodSourceSchema.infer

export const ListVodSourcesResponseSchema = type({
  'Items?': type(ListOfVodSourceSchema).and(type('unknown').describe('Lists the VOD sources.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
    ),
  ),
})

export type ListVodSourcesResponse = typeof ListVodSourcesResponseSchema.infer

export const PutChannelPolicyResponseSchema = type({})

export type PutChannelPolicyResponse = typeof PutChannelPolicyResponseSchema.infer

export const PutPlaybackConfigurationResponseSchema = type({
  'AdDecisionServerUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
    ),
  ),
  'AvailSuppression?': type(AvailSuppressionSchema).and(
    type('unknown').describe(
      'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
    ),
  ),
  'Bumper?': type(BumperSchema).and(
    type('unknown').describe(
      'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
    ),
  ),
  'CdnConfiguration?': type(CdnConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
    ),
  ),
  'ConfigurationAliases?': type(ConfigurationAliasesResponseSchema).and(
    type('unknown').describe(
      'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
    ),
  ),
  'DashConfiguration?': type(DashConfigurationSchema).and(
    type('unknown').describe('The configuration for DASH content.'),
  ),
  'HlsConfiguration?': type(HlsConfigurationSchema).and(
    type('unknown').describe('The configuration for HLS content.'),
  ),
  'LivePreRollConfiguration?': type(LivePreRollConfigurationSchema).and(
    type('unknown').describe('The configuration for pre-roll ad insertion.'),
  ),
  'LogConfiguration?': type(LogConfigurationSchema).and(
    type('unknown').describe('The Amazon CloudWatch log settings for a playback configuration.'),
  ),
  'ManifestProcessingRules?': type(ManifestProcessingRulesSchema).and(
    type('unknown').describe(
      'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The identifier for the playback configuration.'),
  ),
  'PersonalizationThresholdSeconds?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
    ),
  ),
  'PlaybackConfigurationArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) associated with the playback configuration.',
    ),
  ),
  'PlaybackEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The playback endpoint prefix associated with the playback configuration.',
    ),
  ),
  'SessionInitializationEndpointPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The session initialization endpoint prefix associated with the playback configuration.',
    ),
  ),
  'SlateAdUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'TranscodeProfileName?': type(StringSchema).and(
    type('unknown').describe(
      'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
    ),
  ),
  'VideoContentSourceUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
    ),
  ),
})

export type PutPlaybackConfigurationResponse = typeof PutPlaybackConfigurationResponseSchema.infer

export const StartChannelResponseSchema = type({})

export type StartChannelResponse = typeof StartChannelResponseSchema.infer

export const StopChannelResponseSchema = type({})

export type StopChannelResponse = typeof StopChannelResponseSchema.infer

export const UpdateChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the channel.'),
  ),
  'ChannelName?': type(StringSchema).and(type('unknown').describe('The name of the channel.')),
  'ChannelState?': type(ChannelStateSchema).and(
    type('unknown').describe('Returns the state whether the channel is running or not.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp of when the channel was created.'),
  ),
  'FillerSlate?': type(SlateSourceSchema).and(
    type('unknown').describe(
      "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the channel was last modified.'),
  ),
  'Outputs?': type(ResponseOutputsSchema).and(
    type('unknown').describe("The channel's output properties."),
  ),
  'PlaybackMode?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'Tier?': type(StringSchema).and(
    type('unknown').describe('The tier associated with this Channel.'),
  ),
})

export type UpdateChannelResponse = typeof UpdateChannelResponseSchema.infer

export const UpdateLiveSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with this live source.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the live source was created.'),
  ),
  'HttpPackageConfigurations?': type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configurations for the live source on this account.',
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp that indicates when the live source was last modified.',
    ),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the live source.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name of the source location associated with the live source.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type UpdateLiveSourceResponse = typeof UpdateLiveSourceResponseSchema.infer

export const UpdateProgramResponseSchema = type({
  'AdBreaks?': type(ListOfAdBreakSchema).and(
    type('unknown').describe('The ad break configuration settings.'),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN to assign to the program.')),
  'ChannelName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the channel for this program.'),
  ),
  'ClipRange?': type(ClipRangeSchema).and(
    type('unknown').describe('The clip range configuration settings.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The time the program was created.'),
  ),
  'DurationMillis?': type(LongSchema).and(
    type('unknown').describe('The duration of the live program in milliseconds.'),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the LiveSource for this Program.'),
  ),
  'ProgramName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to this program.'),
  ),
  'ScheduledStartTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The scheduled start time for this Program.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name to assign to the source location for this program.'),
  ),
  'VodSourceName?': type(StringSchema).and(
    type('unknown').describe("The name that's used to refer to a VOD source."),
  ),
})

export type UpdateProgramResponse = typeof UpdateProgramResponseSchema.infer

export const UpdateProgramTransitionSchema = type({
  'DurationMillis?': type(LongSchema).and(
    type('unknown').describe('The duration of the live program in seconds.'),
  ),
  'ScheduledStartTimeMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The date and time that the program is scheduled to start, in epoch milliseconds.',
    ),
  ),
}).describe('Program transition configuration.')

export type UpdateProgramTransition = typeof UpdateProgramTransitionSchema.infer

export const UpdateSourceLocationResponseSchema = type({
  'AccessConfiguration?': type(AccessConfigurationSchema).and(
    type('unknown').describe(
      'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
    ),
  ),
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the source location.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the source location was created.'),
  ),
  'DefaultSegmentDeliveryConfiguration?': type(DefaultSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The optional configuration for the host server that serves segments.',
    ),
  ),
  'HttpConfiguration?': type(HttpConfigurationSchema).and(
    type('unknown').describe('The HTTP configuration for the source location.'),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe(
      'The timestamp that indicates when the source location was last modified.',
    ),
  ),
  'SegmentDeliveryConfigurations?': type(ListOfSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
    ),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name of the source location.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type UpdateSourceLocationResponse = typeof UpdateSourceLocationResponseSchema.infer

export const UpdateVodSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) associated with the VOD source.'),
  ),
  'CreationTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the VOD source was created.'),
  ),
  'HttpPackageConfigurations?': type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configurations for the VOD source on this account.',
    ),
  ),
  'LastModifiedTime?': type(TimestampUnixSchema).and(
    type('unknown').describe('The timestamp that indicates when the VOD source was last modified.'),
  ),
  'SourceLocationName?': type(StringSchema).and(
    type('unknown').describe('The name of the source location associated with the VOD source.'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'VodSourceName?': type(StringSchema).and(type('unknown').describe('The name of the VOD source.')),
})

export type UpdateVodSourceResponse = typeof UpdateVodSourceResponseSchema.infer

export const ConfigurationAliasesRequestSchema = type({ '[string]': MapOfStringSchema }).describe(
  'The predefined aliases for dynamic variables.',
)

export type ConfigurationAliasesRequest = typeof ConfigurationAliasesRequestSchema.infer

export const ConfigureLogsForChannelRequestSchema = type({
  ChannelName: type(StringSchema).and(type('unknown').describe('The name of the channel.')),
  LogTypes: type(LogTypesSchema).and(type('unknown').describe('The types of logs to collect.')),
})

export type ConfigureLogsForChannelRequest = typeof ConfigureLogsForChannelRequestSchema.infer

export const ConfigureLogsForPlaybackConfigurationRequestSchema = type({
  PercentEnabled: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
    ),
  ),
  PlaybackConfigurationName: type(StringSchema).and(
    type('unknown').describe('The name of the playback configuration.'),
  ),
}).describe('Configures Amazon CloudWatch log settings for a playback configuration.')

export type ConfigureLogsForPlaybackConfigurationRequest =
  typeof ConfigureLogsForPlaybackConfigurationRequestSchema.infer

export const RequestOutputsSchema = type(RequestOutputItemSchema)
  .array()
  .describe('An object that represents an object in the CreateChannel request.')

export type RequestOutputs = typeof RequestOutputsSchema.infer

export const PlaybackModeSchema = type("'LOOP' | 'LINEAR'")

export type PlaybackMode = typeof PlaybackModeSchema.infer

export const TierSchema = type("'BASIC' | 'STANDARD'")

export type Tier = typeof TierSchema.infer

export const CreateChannelRequestSchema = type({
  'FillerSlate?': type(SlateSourceSchema).and(
    type('unknown').describe(
      "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
    ),
  ),
  Outputs: type(RequestOutputsSchema).and(
    type('unknown').describe("The channel's output properties."),
  ),
  PlaybackMode: type(PlaybackModeSchema).and(
    type('unknown').describe(
      '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'Tier?': type(TierSchema).and(type('unknown').describe('The tier of the channel.')),
})

export type CreateChannelRequest = typeof CreateChannelRequestSchema.infer

export const CreateLiveSourceRequestSchema = type({
  HttpPackageConfigurations: type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configuration parameters for this live source.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type CreateLiveSourceRequest = typeof CreateLiveSourceRequestSchema.infer

export const CreatePrefetchScheduleRequestSchema = type({
  Consumption: type(PrefetchConsumptionSchema).and(
    type('unknown').describe(
      "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
    ),
  ),
  Retrieval: type(PrefetchRetrievalSchema).and(
    type('unknown').describe(
      'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
    ),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
    ),
  ),
})

export type CreatePrefetchScheduleRequest = typeof CreatePrefetchScheduleRequestSchema.infer

export const ScheduleConfigurationSchema = type({
  'ClipRange?': type(ClipRangeSchema).and(
    type('unknown').describe('Program clip range configuration.'),
  ),
  Transition: type(TransitionSchema).and(
    type('unknown').describe('Program transition configurations.'),
  ),
}).describe(
  'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
)

export type ScheduleConfiguration = typeof ScheduleConfigurationSchema.infer

export const CreateProgramRequestSchema = type({
  'AdBreaks?': type(ListOfAdBreakSchema).and(
    type('unknown').describe('The ad break configuration settings.'),
  ),
  'LiveSourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the LiveSource for this Program.'),
  ),
  ScheduleConfiguration: type(ScheduleConfigurationSchema).and(
    type('unknown').describe('The schedule configuration settings.'),
  ),
  SourceLocationName: type(StringSchema).and(
    type('unknown').describe('The name of the source location.'),
  ),
  'VodSourceName?': type(StringSchema).and(
    type('unknown').describe("The name that's used to refer to a VOD source."),
  ),
})

export type CreateProgramRequest = typeof CreateProgramRequestSchema.infer

export const CreateSourceLocationRequestSchema = type({
  'AccessConfiguration?': type(AccessConfigurationSchema).and(
    type('unknown').describe(
      'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
    ),
  ),
  'DefaultSegmentDeliveryConfiguration?': type(DefaultSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe('The optional configuration for the server that serves segments.'),
  ),
  HttpConfiguration: type(HttpConfigurationSchema).and(
    type('unknown').describe("The source's HTTP package configurations."),
  ),
  'SegmentDeliveryConfigurations?': type(ListOfSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'A list of the segment delivery configurations associated with this resource.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type CreateSourceLocationRequest = typeof CreateSourceLocationRequestSchema.infer

export const CreateVodSourceRequestSchema = type({
  HttpPackageConfigurations: type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configuration parameters for this VOD source.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type CreateVodSourceRequest = typeof CreateVodSourceRequestSchema.infer

export const DashConfigurationForPutSchema = type({
  'MpdLocation?': type(StringSchema).and(
    type('unknown').describe(
      "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
    ),
  ),
  'OriginManifestType?': type(OriginManifestTypeSchema).and(
    type('unknown').describe(
      'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
    ),
  ),
}).describe('The configuration for DASH PUT operations.')

export type DashConfigurationForPut = typeof DashConfigurationForPutSchema.infer

export const DeleteChannelPolicyRequestSchema = type({})

export type DeleteChannelPolicyRequest = typeof DeleteChannelPolicyRequestSchema.infer

export const DeleteChannelRequestSchema = type({})

export type DeleteChannelRequest = typeof DeleteChannelRequestSchema.infer

export const DeleteLiveSourceRequestSchema = type({})

export type DeleteLiveSourceRequest = typeof DeleteLiveSourceRequestSchema.infer

export const DeletePlaybackConfigurationRequestSchema = type({})

export type DeletePlaybackConfigurationRequest =
  typeof DeletePlaybackConfigurationRequestSchema.infer

export const DeletePrefetchScheduleRequestSchema = type({})

export type DeletePrefetchScheduleRequest = typeof DeletePrefetchScheduleRequestSchema.infer

export const DeleteProgramRequestSchema = type({})

export type DeleteProgramRequest = typeof DeleteProgramRequestSchema.infer

export const DeleteSourceLocationRequestSchema = type({})

export type DeleteSourceLocationRequest = typeof DeleteSourceLocationRequestSchema.infer

export const DeleteVodSourceRequestSchema = type({})

export type DeleteVodSourceRequest = typeof DeleteVodSourceRequestSchema.infer

export const DescribeChannelRequestSchema = type({})

export type DescribeChannelRequest = typeof DescribeChannelRequestSchema.infer

export const DescribeLiveSourceRequestSchema = type({})

export type DescribeLiveSourceRequest = typeof DescribeLiveSourceRequestSchema.infer

export const DescribeProgramRequestSchema = type({})

export type DescribeProgramRequest = typeof DescribeProgramRequestSchema.infer

export const DescribeSourceLocationRequestSchema = type({})

export type DescribeSourceLocationRequest = typeof DescribeSourceLocationRequestSchema.infer

export const DescribeVodSourceRequestSchema = type({})

export type DescribeVodSourceRequest = typeof DescribeVodSourceRequestSchema.infer

export const GetChannelPolicyRequestSchema = type({})

export type GetChannelPolicyRequest = typeof GetChannelPolicyRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetChannelScheduleRequestSchema = type({})

export type GetChannelScheduleRequest = typeof GetChannelScheduleRequestSchema.infer

export const GetPlaybackConfigurationRequestSchema = type({})

export type GetPlaybackConfigurationRequest = typeof GetPlaybackConfigurationRequestSchema.infer

export const GetPrefetchScheduleRequestSchema = type({})

export type GetPrefetchScheduleRequest = typeof GetPrefetchScheduleRequestSchema.infer

export const ListAlertsRequestSchema = type({})

export type ListAlertsRequest = typeof ListAlertsRequestSchema.infer

export const ListChannelsRequestSchema = type({})

export type ListChannelsRequest = typeof ListChannelsRequestSchema.infer

export const ListLiveSourcesRequestSchema = type({})

export type ListLiveSourcesRequest = typeof ListLiveSourcesRequestSchema.infer

export const ListPlaybackConfigurationsRequestSchema = type({})

export type ListPlaybackConfigurationsRequest = typeof ListPlaybackConfigurationsRequestSchema.infer

export const IntegerMin1Max100Schema = type('number.integer >= 1 & number.integer <= 100')

export type IntegerMin1Max100 = typeof IntegerMin1Max100Schema.infer

export const ListPrefetchSchedulesRequestSchema = type({
  'MaxResults?': type(IntegerMin1Max100Schema).and(
    type('unknown').describe(
      'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
    ),
  ),
  'StreamId?': type(StringSchema).and(
    type('unknown').describe(
      'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
    ),
  ),
})

export type ListPrefetchSchedulesRequest = typeof ListPrefetchSchedulesRequestSchema.infer

export const ListSourceLocationsRequestSchema = type({})

export type ListSourceLocationsRequest = typeof ListSourceLocationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListVodSourcesRequestSchema = type({})

export type ListVodSourcesRequest = typeof ListVodSourcesRequestSchema.infer

export const PutChannelPolicyRequestSchema = type({
  Policy: type(StringSchema).and(
    type('unknown').describe('Adds an IAM role that determines the permissions of your channel.'),
  ),
})

export type PutChannelPolicyRequest = typeof PutChannelPolicyRequestSchema.infer

export const PutPlaybackConfigurationRequestSchema = type({
  'AdDecisionServerUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
    ),
  ),
  'AvailSuppression?': type(AvailSuppressionSchema).and(
    type('unknown').describe(
      'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
    ),
  ),
  'Bumper?': type(BumperSchema).and(
    type('unknown').describe(
      'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
    ),
  ),
  'CdnConfiguration?': type(CdnConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
    ),
  ),
  'ConfigurationAliases?': type(ConfigurationAliasesRequestSchema).and(
    type('unknown').describe(
      'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
    ),
  ),
  'DashConfiguration?': type(DashConfigurationForPutSchema).and(
    type('unknown').describe('The configuration for DASH content.'),
  ),
  'LivePreRollConfiguration?': type(LivePreRollConfigurationSchema).and(
    type('unknown').describe('The configuration for pre-roll ad insertion.'),
  ),
  'ManifestProcessingRules?': type(ManifestProcessingRulesSchema).and(
    type('unknown').describe(
      'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('The identifier for the playback configuration.'),
  ),
  'PersonalizationThresholdSeconds?': type(IntegerMin1Schema).and(
    type('unknown').describe(
      'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
    ),
  ),
  'SlateAdUrl?': type(StringSchema).and(
    type('unknown').describe(
      "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
  'TranscodeProfileName?': type(StringSchema).and(
    type('unknown').describe(
      'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
    ),
  ),
  'VideoContentSourceUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
    ),
  ),
})

export type PutPlaybackConfigurationRequest = typeof PutPlaybackConfigurationRequestSchema.infer

export const StartChannelRequestSchema = type({})

export type StartChannelRequest = typeof StartChannelRequestSchema.infer

export const StopChannelRequestSchema = type({})

export type StopChannelRequest = typeof StopChannelRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateChannelRequestSchema = type({
  'FillerSlate?': type(SlateSourceSchema).and(
    type('unknown').describe(
      "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
    ),
  ),
  Outputs: type(RequestOutputsSchema).and(
    type('unknown').describe("The channel's output properties."),
  ),
})

export type UpdateChannelRequest = typeof UpdateChannelRequestSchema.infer

export const UpdateLiveSourceRequestSchema = type({
  HttpPackageConfigurations: type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configurations for the live source on this account.',
    ),
  ),
})

export type UpdateLiveSourceRequest = typeof UpdateLiveSourceRequestSchema.infer

export const UpdateProgramScheduleConfigurationSchema = type({
  'ClipRange?': type(ClipRangeSchema).and(
    type('unknown').describe('Program clip range configuration.'),
  ),
  'Transition?': type(UpdateProgramTransitionSchema).and(
    type('unknown').describe('Program transition configuration.'),
  ),
}).describe('Schedule configuration parameters.')

export type UpdateProgramScheduleConfiguration =
  typeof UpdateProgramScheduleConfigurationSchema.infer

export const UpdateProgramRequestSchema = type({
  'AdBreaks?': type(ListOfAdBreakSchema).and(
    type('unknown').describe('The ad break configuration settings.'),
  ),
  ScheduleConfiguration: type(UpdateProgramScheduleConfigurationSchema).and(
    type('unknown').describe('The schedule configuration settings.'),
  ),
})

export type UpdateProgramRequest = typeof UpdateProgramRequestSchema.infer

export const UpdateSourceLocationRequestSchema = type({
  'AccessConfiguration?': type(AccessConfigurationSchema).and(
    type('unknown').describe(
      'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
    ),
  ),
  'DefaultSegmentDeliveryConfiguration?': type(DefaultSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'The optional configuration for the host server that serves segments.',
    ),
  ),
  HttpConfiguration: type(HttpConfigurationSchema).and(
    type('unknown').describe('The HTTP configuration for the source location.'),
  ),
  'SegmentDeliveryConfigurations?': type(ListOfSegmentDeliveryConfigurationSchema).and(
    type('unknown').describe(
      'A list of the segment delivery configurations associated with this resource.',
    ),
  ),
})

export type UpdateSourceLocationRequest = typeof UpdateSourceLocationRequestSchema.infer

export const UpdateVodSourceRequestSchema = type({
  HttpPackageConfigurations: type(HttpPackageConfigurationsSchema).and(
    type('unknown').describe(
      'A list of HTTP package configurations for the VOD source on this account.',
    ),
  ),
})

export type UpdateVodSourceRequest = typeof UpdateVodSourceRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putConfigureLogsChannelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ChannelName: type('string').describe('The name of the channel.'),
      LogTypes: type(LogTypeSchema).array().describe('The types of logs to collect.'),
    })['~standard'],
  },
  response: { '~standard': ConfigureLogsForChannelResponseSchema['~standard'] },
})

export const putConfigureLogsPlaybackConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      PercentEnabled: type('number.integer').describe(
        '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
      ),
      PlaybackConfigurationName: type('string').describe('The name of the playback configuration.'),
    })['~standard'],
  },
  response: { '~standard': ConfigureLogsForPlaybackConfigurationResponseSchema['~standard'] },
})

export const getChannelChannelNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeChannelResponseSchema['~standard'] },
})

export const putChannelChannelNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'FillerSlate?': type({
        'SourceLocationName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the source location where the slate VOD source is stored.',
          ),
        ),
        'VodSourceName?': type(StringSchema).and(
          type('unknown').describe(
            'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
          ),
        ),
      }).describe('Slate VOD source configuration.'),
      Outputs: type(RequestOutputItemSchema)
        .array()
        .describe('An object that represents an object in the CreateChannel request.'),
    })['~standard'],
  },
  response: { '~standard': UpdateChannelResponseSchema['~standard'] },
})

export const postChannelChannelNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'FillerSlate?': type({
        'SourceLocationName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the source location where the slate VOD source is stored.',
          ),
        ),
        'VodSourceName?': type(StringSchema).and(
          type('unknown').describe(
            'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
          ),
        ),
      }).describe('Slate VOD source configuration.'),
      Outputs: type(RequestOutputItemSchema)
        .array()
        .describe('An object that represents an object in the CreateChannel request.'),
      PlaybackMode: type("'LOOP' | 'LINEAR'").describe(
        '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
      'Tier?': type("'BASIC' | 'STANDARD'").describe('The tier of the channel.'),
    })['~standard'],
  },
  response: { '~standard': CreateChannelResponseSchema['~standard'] },
})

export const deleteChannelChannelNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteChannelResponseSchema['~standard'] },
})

export const getChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string', ProgramName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeProgramResponseSchema['~standard'] },
})

export const putChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string', ProgramName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AdBreaks?': type(AdBreakSchema).array().describe('The ad break configuration settings.'),
      ScheduleConfiguration: type({
        'ClipRange?': type(ClipRangeSchema).and(
          type('unknown').describe('Program clip range configuration.'),
        ),
        'Transition?': type(UpdateProgramTransitionSchema).and(
          type('unknown').describe('Program transition configuration.'),
        ),
      }).describe('Schedule configuration parameters.'),
    })['~standard'],
  },
  response: { '~standard': UpdateProgramResponseSchema['~standard'] },
})

export const postChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string', ProgramName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AdBreaks?': type(AdBreakSchema).array().describe('The ad break configuration settings.'),
      'LiveSourceName?': type('string').describe('The name of the LiveSource for this Program.'),
      ScheduleConfiguration: type({
        'ClipRange?': type(ClipRangeSchema).and(
          type('unknown').describe('Program clip range configuration.'),
        ),
        'Transition?': type(TransitionSchema).and(
          type('unknown').describe('Program transition configurations.'),
        ),
      }).describe(
        'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
      ),
      SourceLocationName: type('string').describe('The name of the source location.'),
      'VodSourceName?': type('string').describe("The name that's used to refer to a VOD source."),
    })['~standard'],
  },
  response: { '~standard': CreateProgramResponseSchema['~standard'] },
})

export const deleteChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string', ProgramName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteProgramResponseSchema['~standard'] },
})

export const getChannelChannelNamePolicyHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetChannelPolicyResponseSchema['~standard'] },
})

export const putChannelChannelNamePolicyHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Policy: type('string').describe(
        'Adds an IAM role that determines the permissions of your channel.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutChannelPolicyResponseSchema['~standard'] },
})

export const deleteChannelChannelNamePolicyHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteChannelPolicyResponseSchema['~standard'] },
})

export const getChannelChannelNameScheduleHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'durationMinutes?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetChannelScheduleResponseSchema['~standard'] },
})

export const putChannelChannelNameStartHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StartChannelResponseSchema['~standard'] },
})

export const putChannelChannelNameStopHandler = defineHandler({
  param: { '~standard': type({ ChannelName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopChannelResponseSchema['~standard'] },
})

export const getSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ LiveSourceName: 'string', SourceLocationName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeLiveSourceResponseSchema['~standard'] },
})

export const putSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ LiveSourceName: 'string', SourceLocationName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
    })['~standard'],
  },
  response: { '~standard': UpdateLiveSourceResponseSchema['~standard'] },
})

export const postSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ LiveSourceName: 'string', SourceLocationName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateLiveSourceResponseSchema['~standard'] },
})

export const deleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ LiveSourceName: 'string', SourceLocationName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteLiveSourceResponseSchema['~standard'] },
})

export const getSourceLocationSourceLocationNameHandler = defineHandler({
  param: { '~standard': type({ SourceLocationName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeSourceLocationResponseSchema['~standard'] },
})

export const putSourceLocationSourceLocationNameHandler = defineHandler({
  param: { '~standard': type({ SourceLocationName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AccessConfiguration?': type({
        'AccessType?': type(AccessTypeSchema).and(
          type('unknown').describe(
            '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
          ),
        ),
        'SecretsManagerAccessTokenConfiguration?': type(
          SecretsManagerAccessTokenConfigurationSchema,
        ).and(
          type('unknown').describe('AWS Secrets Manager access token configuration parameters.'),
        ),
      }).describe('Access configuration parameters.'),
      'DefaultSegmentDeliveryConfiguration?': type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe(
        "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
      ),
      HttpConfiguration: type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe('The HTTP configuration for the source location.'),
      'SegmentDeliveryConfigurations?': type(SegmentDeliveryConfigurationSchema)
        .array()
        .describe('A list of the segment delivery configurations associated with this resource.'),
    })['~standard'],
  },
  response: { '~standard': UpdateSourceLocationResponseSchema['~standard'] },
})

export const postSourceLocationSourceLocationNameHandler = defineHandler({
  param: { '~standard': type({ SourceLocationName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AccessConfiguration?': type({
        'AccessType?': type(AccessTypeSchema).and(
          type('unknown').describe(
            '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
          ),
        ),
        'SecretsManagerAccessTokenConfiguration?': type(
          SecretsManagerAccessTokenConfigurationSchema,
        ).and(
          type('unknown').describe('AWS Secrets Manager access token configuration parameters.'),
        ),
      }).describe('Access configuration parameters.'),
      'DefaultSegmentDeliveryConfiguration?': type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe(
        "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
      ),
      HttpConfiguration: type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe('The HTTP configuration for the source location.'),
      'SegmentDeliveryConfigurations?': type(SegmentDeliveryConfigurationSchema)
        .array()
        .describe('A list of the segment delivery configurations associated with this resource.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateSourceLocationResponseSchema['~standard'] },
})

export const deleteSourceLocationSourceLocationNameHandler = defineHandler({
  param: { '~standard': type({ SourceLocationName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSourceLocationResponseSchema['~standard'] },
})

export const getSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ SourceLocationName: 'string', VodSourceName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeVodSourceResponseSchema['~standard'] },
})

export const putSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ SourceLocationName: 'string', VodSourceName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
    })['~standard'],
  },
  response: { '~standard': UpdateVodSourceResponseSchema['~standard'] },
})

export const postSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ SourceLocationName: 'string', VodSourceName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateVodSourceResponseSchema['~standard'] },
})

export const deleteSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: {
    '~standard': type({ SourceLocationName: 'string', VodSourceName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteVodSourceResponseSchema['~standard'] },
})

export const getSourceLocationSourceLocationNameLiveSourcesHandler = defineHandler({
  param: { '~standard': type({ SourceLocationName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLiveSourcesResponseSchema['~standard'] },
})

export const getSourceLocationSourceLocationNameVodSourcesHandler = defineHandler({
  param: { '~standard': type({ SourceLocationName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVodSourcesResponseSchema['~standard'] },
})

export const getPrefetchSchedulePlaybackConfigurationNameNameHandler = defineHandler({
  param: {
    '~standard': type({ Name: 'string', PlaybackConfigurationName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPrefetchScheduleResponseSchema['~standard'] },
})

export const postPrefetchSchedulePlaybackConfigurationNameNameHandler = defineHandler({
  param: {
    '~standard': type({ Name: 'string', PlaybackConfigurationName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Consumption: type({
        'AvailMatchingCriteria?': type(ListOfAvailMatchingCriteriaSchema).and(
          type('unknown').describe(
            'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
          ),
        ),
        'EndTime?': type(TimestampUnixSchema).and(
          type('unknown').describe(
            "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
          ),
        ),
        'StartTime?': type(TimestampUnixSchema).and(
          type('unknown').describe(
            "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
          ),
        ),
      }).describe(
        'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
      ),
      Retrieval: type({
        'DynamicVariables?': type(MapOfStringSchema).and(
          type('unknown').describe(
            '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
          ),
        ),
        'EndTime?': type(TimestampUnixSchema).and(
          type('unknown').describe(
            'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
          ),
        ),
        'StartTime?': type(TimestampUnixSchema).and(
          type('unknown').describe(
            'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
          ),
        ),
      }).describe(
        'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
      ),
      'StreamId?': type('string').describe(
        'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreatePrefetchScheduleResponseSchema['~standard'] },
})

export const deletePrefetchSchedulePlaybackConfigurationNameNameHandler = defineHandler({
  param: {
    '~standard': type({ Name: 'string', PlaybackConfigurationName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePrefetchScheduleResponseSchema['~standard'] },
})

export const postPrefetchSchedulePlaybackConfigurationNameHandler = defineHandler({
  param: { '~standard': type({ PlaybackConfigurationName: 'string' })['~standard'] },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
      ),
      'NextToken?': type('string').describe(
        "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
      ),
      'StreamId?': type('string').describe(
        'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListPrefetchSchedulesResponseSchema['~standard'] },
})

export const getPlaybackConfigurationNameHandler = defineHandler({
  param: { '~standard': type({ Name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPlaybackConfigurationResponseSchema['~standard'] },
})

export const deletePlaybackConfigurationNameHandler = defineHandler({
  param: { '~standard': type({ Name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePlaybackConfigurationResponseSchema['~standard'] },
})

export const putPlaybackConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AdDecisionServerUrl?': type('string').describe(
        'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
      ),
      'AvailSuppression?': type({
        'Mode?': type(ModeSchema).and(
          type('unknown').describe(
            "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
          ),
        ),
        'Value?': type(StringSchema).and(
          type('unknown').describe(
            "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
          ),
        ),
      }).describe(
        'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
      ),
      'Bumper?': type({
        'EndUrl?': type(StringSchema).and(
          type('unknown').describe('The URL for the end bumper asset.'),
        ),
        'StartUrl?': type(StringSchema).and(
          type('unknown').describe('The URL for the start bumper asset.'),
        ),
      }).describe(
        'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
      ),
      'CdnConfiguration?': type({
        'AdSegmentUrlPrefix?': type(StringSchema).and(
          type('unknown').describe(
            "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
          ),
        ),
        'ContentSegmentUrlPrefix?': type(StringSchema).and(
          type('unknown').describe(
            "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
          ),
        ),
      }).describe(
        'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
      ),
      'ConfigurationAliases?': type({ '[string]': MapOfStringSchema }).describe(
        'The predefined aliases for dynamic variables.',
      ),
      'DashConfiguration?': type({
        'MpdLocation?': type(StringSchema).and(
          type('unknown').describe(
            "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
          ),
        ),
        'OriginManifestType?': type(OriginManifestTypeSchema).and(
          type('unknown').describe(
            'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
          ),
        ),
      }).describe('The configuration for DASH PUT operations.'),
      'LivePreRollConfiguration?': type({
        'AdDecisionServerUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
          ),
        ),
        'MaxDurationSeconds?': type(IntegerSchema).and(
          type('unknown').describe(
            "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
          ),
        ),
      }).describe('The configuration for pre-roll ad insertion.'),
      'ManifestProcessingRules?': type({
        'AdMarkerPassthrough?': type(AdMarkerPassthroughSchema).and(
          type('unknown').describe(
            '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
          ),
        ),
      }).describe(
        'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
      ),
      Name: type('string').describe('The identifier for the playback configuration.'),
      'PersonalizationThresholdSeconds?': type('number.integer >= 1').describe(
        'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
      ),
      'SlateAdUrl?': type('string').describe(
        "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
      'TranscodeProfileName?': type('string').describe(
        'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
      ),
      'VideoContentSourceUrl?': type('string').describe(
        'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutPlaybackConfigurationResponseSchema['~standard'] },
})

export const getAlertsResourceArnHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      resourceArn: 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAlertsResponseSchema['~standard'] },
})

export const getChannelsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListChannelsResponseSchema['~standard'] },
})

export const getPlaybackConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPlaybackConfigurationsResponseSchema['~standard'] },
})

export const getSourceLocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSourceLocationsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ ResourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ ResourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': StringSchema }).describe(
        'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    })['~standard'],
  },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ ResourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
