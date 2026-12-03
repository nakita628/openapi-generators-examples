import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const LogTypeSchema = v.literal('AS_RUN')

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const LogTypesSchema = v.array(LogTypeSchema)

export type LogTypes = v.InferOutput<typeof LogTypesSchema>

export const ConfigureLogsForChannelResponseSchema = v.partial(
  v.object({
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the channel.')),
    ]),
    LogTypes: v.intersect([
      LogTypesSchema,
      v.pipe(v.any(), v.description('The types of logs collected.')),
    ]),
  }),
)

export type ConfigureLogsForChannelResponse = v.InferOutput<
  typeof ConfigureLogsForChannelResponseSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ConfigureLogsForPlaybackConfigurationResponseSchema = v.object({
  PercentEnabled: v.intersect([
    IntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        'The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account.',
      ),
    ),
  ]),
  PlaybackConfigurationName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the playback configuration.')),
    ]),
  ),
})

export type ConfigureLogsForPlaybackConfigurationResponse = v.InferOutput<
  typeof ConfigureLogsForPlaybackConfigurationResponseSchema
>

export const ChannelStateSchema = v.picklist(['RUNNING', 'STOPPED'])

export type ChannelState = v.InferOutput<typeof ChannelStateSchema>

export const TimestampUnixSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampUnix = v.InferOutput<typeof TimestampUnixSchema>

export const SlateSourceSchema = v.pipe(
  v.partial(
    v.object({
      SourceLocationName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the source location where the slate VOD source is stored.'),
        ),
      ]),
      VodSourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Slate VOD source configuration.'),
)

export type SlateSource = v.InferOutput<typeof SlateSourceSchema>

export const DashPlaylistSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ManifestWindowSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
          ),
        ),
      ]),
      MinBufferTimeSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum amount of content (measured in seconds) that a player must keep available in the buffer. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
          ),
        ),
      ]),
      MinUpdatePeriodSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum amount of time (in seconds) that the player should wait before requesting updates to the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
          ),
        ),
      ]),
      SuggestedPresentationDelaySeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time (in seconds) that the player should be from the live point at the end of the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Dash manifest configuration parameters.'),
)

export type DashPlaylistSettings = v.InferOutput<typeof DashPlaylistSettingsSchema>

export const HlsPlaylistSettingsSchema = v.pipe(
  v.partial(
    v.object({
      ManifestWindowSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
          ),
        ),
      ]),
    }),
  ),
  v.description('HLS playlist configuration parameters.'),
)

export type HlsPlaylistSettings = v.InferOutput<typeof HlsPlaylistSettingsSchema>

export const ResponseOutputItemSchema = v.pipe(
  v.object({
    DashPlaylistSettings: v.optional(
      v.intersect([
        DashPlaylistSettingsSchema,
        v.pipe(v.any(), v.description('DASH manifest configuration settings.')),
      ]),
    ),
    HlsPlaylistSettings: v.optional(
      v.intersect([
        HlsPlaylistSettingsSchema,
        v.pipe(v.any(), v.description('HLS manifest configuration settings.')),
      ]),
    ),
    ManifestName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the manifest for the channel that will appear in the channel output's playback URL.",
        ),
      ),
    ]),
    PlaybackUrl: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The URL used for playback by content players.')),
    ]),
    SourceGroup: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string used to associate a package configuration source group with a channel output.',
        ),
      ),
    ]),
  }),
  v.description('The output item response.'),
)

export type ResponseOutputItem = v.InferOutput<typeof ResponseOutputItemSchema>

export const ResponseOutputsSchema = v.array(ResponseOutputItemSchema)

export type ResponseOutputs = v.InferOutput<typeof ResponseOutputsSchema>

export const MapOfStringSchema = v.record(v.string(), StringSchema)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const CreateChannelResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) to assign to the channel.')),
    ]),
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the channel.')),
    ]),
    ChannelState: v.intersect([
      ChannelStateSchema,
      v.pipe(v.any(), v.description('Indicates whether the channel is in a running state or not.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The timestamp of when the channel was created.')),
    ]),
    FillerSlate: v.intersect([
      SlateSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the slate used to fill gaps between programs in the schedule.',
        ),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The timestamp of when the channel was last modified.')),
    ]),
    Outputs: v.intersect([
      ResponseOutputsSchema,
      v.pipe(v.any(), v.description('The output properties to assign to the channel.')),
    ]),
    PlaybackMode: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The playback mode to assign to the channel.')),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
    Tier: v.intersect([StringSchema, v.pipe(v.any(), v.description('The tier of the channel.'))]),
  }),
)

export type CreateChannelResponse = v.InferOutput<typeof CreateChannelResponseSchema>

export const RequestOutputItemSchema = v.pipe(
  v.object({
    DashPlaylistSettings: v.optional(
      v.intersect([
        DashPlaylistSettingsSchema,
        v.pipe(v.any(), v.description('DASH manifest configuration parameters.')),
      ]),
    ),
    HlsPlaylistSettings: v.optional(
      v.intersect([
        HlsPlaylistSettingsSchema,
        v.pipe(v.any(), v.description('HLS playlist configuration parameters.')),
      ]),
    ),
    ManifestName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the manifest for the channel. The name appears in the <code>PlaybackUrl</code>.',
        ),
      ),
    ]),
    SourceGroup: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string used to match which <code>HttpPackageConfiguration</code> is used for each <code>VodSource</code>.',
        ),
      ),
    ]),
  }),
  v.description('The output configuration for this channel.'),
)

export type RequestOutputItem = v.InferOutput<typeof RequestOutputItemSchema>

export const TypeSchema = v.picklist(['DASH', 'HLS'])

export type Type = v.InferOutput<typeof TypeSchema>

export const HttpPackageConfigurationSchema = v.pipe(
  v.object({
    Path: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The relative path to the URL for this VOD source. This is combined with <code>SourceLocation::HttpConfiguration::BaseUrl</code> to form a valid URL.',
        ),
      ),
    ]),
    SourceGroup: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the source group. This has to match one of the <code>Channel::Outputs::SourceGroup</code>.',
        ),
      ),
    ]),
    Type: v.intersect([
      TypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The streaming protocol for this package configuration. Supported values are <code>HLS</code> and <code>DASH</code>.',
        ),
      ),
    ]),
  }),
  v.description('The HTTP package configuration properties for the requested VOD source.'),
)

export type HttpPackageConfiguration = v.InferOutput<typeof HttpPackageConfigurationSchema>

export const HttpPackageConfigurationsSchema = v.pipe(
  v.array(HttpPackageConfigurationSchema),
  v.description("The VOD source's HTTP package configuration settings."),
)

export type HttpPackageConfigurations = v.InferOutput<typeof HttpPackageConfigurationsSchema>

export const CreateLiveSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN to assign to the live source.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the live source was created.')),
    ]),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('A list of HTTP package configuration parameters for this live source.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the live source was last modified.')),
    ]),
    LiveSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the live source.')),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name to assign to the source location of the live source.'),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  }),
)

export type CreateLiveSourceResponse = v.InferOutput<typeof CreateLiveSourceResponseSchema>

export const OperatorSchema = v.literal('EQUALS')

export type Operator = v.InferOutput<typeof OperatorSchema>

export const AvailMatchingCriteriaSchema = v.pipe(
  v.object({
    DynamicVariable: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dynamic variable(s) that MediaTailor should use as avail matching criteria. MediaTailor only places the prefetched ads into the avail if the avail matches the criteria defined by the dynamic variable. For information about dynamic variables, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">Using dynamic ad variables</a> in the <i>MediaTailor User Guide</i>.</p> <p>You can include up to 100 dynamic variables.</p>',
        ),
      ),
    ]),
    Operator: v.intersect([
      OperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the <code>DynamicVariable</code> specified in <code>AvailMatchingCriteria</code>, the Operator that is used for the comparison.',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>MediaTailor only places (consumes) prefetched ads if the ad break meets the criteria defined by the dynamic variables. This gives you granular control over which ad break to place the prefetched ads into.</p> <p>As an example, let's say that you set <code>DynamicVariable</code> to <code>scte.event_id</code> and <code>Operator</code> to <code>EQUALS</code>, and your playback configuration has an ADS URL of <code>https://my.ads.server.com/path?&amp;podId=[scte.avail_num]&amp;event=[scte.event_id]&amp;duration=[session.avail_duration_secs]</code>. And the prefetch request to the ADS contains these values <code>https://my.ads.server.com/path?&amp;podId=3&amp;event=my-awesome-event&amp;duration=30</code>. MediaTailor will only insert the prefetched ads into the ad break if has a SCTE marker with an event id of <code>my-awesome-event</code>, since it must match the event id that MediaTailor uses to query the ADS.</p> <p>You can specify up to five <code>AvailMatchingCriteria</code>. If you specify multiple <code>AvailMatchingCriteria</code>, MediaTailor combines them to match using a logical <code>AND</code>. You can model logical <code>OR</code> combinations by creating multiple prefetch schedules.</p>",
  ),
)

export type AvailMatchingCriteria = v.InferOutput<typeof AvailMatchingCriteriaSchema>

export const ListOfAvailMatchingCriteriaSchema = v.array(AvailMatchingCriteriaSchema)

export type ListOfAvailMatchingCriteria = v.InferOutput<typeof ListOfAvailMatchingCriteriaSchema>

export const PrefetchConsumptionSchema = v.pipe(
  v.object({
    AvailMatchingCriteria: v.optional(
      v.intersect([
        ListOfAvailMatchingCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
          ),
        ),
      ]),
    ),
    EndTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
        ),
      ),
    ]),
    StartTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
  ),
)

export type PrefetchConsumption = v.InferOutput<typeof PrefetchConsumptionSchema>

export const PrefetchRetrievalSchema = v.pipe(
  v.object({
    DynamicVariables: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
          ),
        ),
      ]),
    ),
    EndTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
        ),
      ),
    ]),
    StartTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
  ),
)

export type PrefetchRetrieval = v.InferOutput<typeof PrefetchRetrievalSchema>

export const CreatePrefetchScheduleResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN to assign to the prefetch schedule.')),
    ]),
    Consumption: v.intersect([
      PrefetchConsumptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the prefetch schedule.')),
    ]),
    PlaybackConfigurationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the playback configuration.')),
    ]),
    Retrieval: v.intersect([
      PrefetchRetrievalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
        ),
      ),
    ]),
    StreamId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
        ),
      ),
    ]),
  }),
)

export type CreatePrefetchScheduleResponse = v.InferOutput<
  typeof CreatePrefetchScheduleResponseSchema
>

export const MessageTypeSchema = v.picklist(['SPLICE_INSERT', 'TIME_SIGNAL'])

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const SpliceInsertMessageSchema = v.pipe(
  v.partial(
    v.object({
      AvailNum: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is written to <code>splice_insert.avail_num</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
          ),
        ),
      ]),
      AvailsExpected: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is written to <code>splice_insert.avails_expected</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
          ),
        ),
      ]),
      SpliceEventId: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is written to <code>splice_insert.splice_event_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>1</code>.',
          ),
        ),
      ]),
      UniqueProgramId: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is written to <code>splice_insert.unique_program_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Splice insert message configuration.'),
)

export type SpliceInsertMessage = v.InferOutput<typeof SpliceInsertMessageSchema>

export const Integer2Schema = v.pipe(v.number(), v.integer())

export type Integer2 = v.InferOutput<typeof Integer2Schema>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const SegmentationDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      SegmentNum: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The segment number to assign to the <code>segmentation_descriptor.segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
          ),
        ),
      ]),
      SegmentationEventId: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Event Identifier to assign to the <code>segmentation_descriptor.segmentation_event_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The default value is 1.',
          ),
        ),
      ]),
      SegmentationTypeId: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Type Identifier to assign to the <code>segmentation_descriptor.segmentation_type_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 48.',
          ),
        ),
      ]),
      SegmentationUpid: v.intersect([
        String2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Upid to assign to the <code>segmentation_descriptor.segmentation_upid</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The value must be a hexadecimal string containing only the characters 0 though 9 and A through F. The default value is "" (an empty string).',
          ),
        ),
      ]),
      SegmentationUpidType: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The Upid Type to assign to the <code>segmentation_descriptor.segmentation_upid_type</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 14.',
          ),
        ),
      ]),
      SegmentsExpected: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of segments expected, which is assigned to the <code>segmentation_descriptor.segments_expectedS</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
          ),
        ),
      ]),
      SubSegmentNum: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The sub-segment number to assign to the <code>segmentation_descriptor.sub_segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The defualt value is null.',
          ),
        ),
      ]),
      SubSegmentsExpected: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of sub-segments expected, which is assigned to the <code>segmentation_descriptor.sub_segments_expected</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>The <code>segmentation_descriptor</code> message can contain advanced metadata fields, like content identifiers, to convey a wide range of information about the ad break. MediaTailor writes the ad metadata in the egress manifest as part of the <code>EXT-X-DATERANGE</code> or <code>EventStream</code> ad marker's SCTE-35 data.</p> <p> <code>segmentation_descriptor</code> messages must be sent with the <code>time_signal</code> message type.</p> <p>See the <code>segmentation_descriptor()</code> table of the 2022 SCTE-35 specification for more information.</p>",
  ),
)

export type SegmentationDescriptor = v.InferOutput<typeof SegmentationDescriptorSchema>

export const SegmentationDescriptorListSchema = v.array(SegmentationDescriptorSchema)

export type SegmentationDescriptorList = v.InferOutput<typeof SegmentationDescriptorListSchema>

export const TimeSignalMessageSchema = v.pipe(
  v.partial(
    v.object({
      SegmentationDescriptors: v.intersect([
        SegmentationDescriptorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configurations for the SCTE-35 <code>segmentation_descriptor</code> message(s) sent with the <code>time_signal</code> message.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The SCTE-35 <code>time_signal</code> message can be sent with one or more <code>segmentation_descriptor</code> messages. A <code>time_signal</code> message can be sent only if a single <code>segmentation_descriptor</code> message is sent.</p> <p>The <code>time_signal</code> message contains only the <code>splice_time</code> field which is constructed using a given presentation timestamp. When sending a <code>time_signal</code> message, the <code>splice_command_type</code> field in the <code>splice_info_section</code> message is set to 6 (0x06).</p> <p>See the <code>time_signal()</code> table of the 2022 SCTE-35 specification for more information.</p>',
  ),
)

export type TimeSignalMessage = v.InferOutput<typeof TimeSignalMessageSchema>

export const AdBreakSchema = v.pipe(
  v.partial(
    v.object({
      MessageType: v.intersect([
        MessageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SCTE-35 ad insertion type. Accepted value: <code>SPLICE_INSERT</code>, <code>TIME_SIGNAL</code>.',
          ),
        ),
      ]),
      OffsetMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long (in milliseconds) after the beginning of the program that an ad starts. This value must fall within 100ms of a segment boundary, otherwise the ad break will be skipped.',
          ),
        ),
      ]),
      Slate: v.intersect([
        SlateSourceSchema,
        v.pipe(v.any(), v.description('Ad break slate configuration.')),
      ]),
      SpliceInsertMessage: v.intersect([
        SpliceInsertMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'This defines the SCTE-35 <code>splice_insert()</code> message inserted around the ad. For information about using <code>splice_insert()</code>, see the SCTE-35 specficiaiton, section 9.7.3.1.',
          ),
        ),
      ]),
      TimeSignalMessage: v.intersect([
        TimeSignalMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Defines the SCTE-35 <code>time_signal</code> message inserted around the ad.</p> <p>Programs on a channel's schedule can be configured with one or more ad breaks. You can attach a <code>splice_insert</code> SCTE-35 message to the ad break. This message provides basic metadata about the ad break.</p> <p>See section 9.7.4 of the 2022 SCTE-35 specification for more information.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Ad break configuration parameters.'),
)

export type AdBreak = v.InferOutput<typeof AdBreakSchema>

export const ListOfAdBreakSchema = v.array(AdBreakSchema)

export type ListOfAdBreak = v.InferOutput<typeof ListOfAdBreakSchema>

export const ClipRangeSchema = v.pipe(
  v.object({
    EndOffsetMillis: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end offset of the clip range, in milliseconds, starting from the beginning of the VOD source associated with the program.',
        ),
      ),
    ]),
  }),
  v.description('Clip range configuration for the VOD source associated with the program.'),
)

export type ClipRange = v.InferOutput<typeof ClipRangeSchema>

export const CreateProgramResponseSchema = v.partial(
  v.object({
    AdBreaks: v.intersect([
      ListOfAdBreakSchema,
      v.pipe(v.any(), v.description('The ad break configuration settings.')),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN to assign to the program.')),
    ]),
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the channel for this program.')),
    ]),
    ClipRange: v.intersect([
      ClipRangeSchema,
      v.pipe(v.any(), v.description('The clip range configuration settings.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the program was created.')),
    ]),
    DurationMillis: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The duration of the live program in milliseconds.')),
    ]),
    LiveSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the LiveSource for this Program.')),
    ]),
    ProgramName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to this program.')),
    ]),
    ScheduledStartTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The scheduled start time for this Program.')),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the source location for this program.')),
    ]),
    VodSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The name that's used to refer to a VOD source.")),
    ]),
  }),
)

export type CreateProgramResponse = v.InferOutput<typeof CreateProgramResponseSchema>

export const RelativePositionSchema = v.picklist(['BEFORE_PROGRAM', 'AFTER_PROGRAM'])

export type RelativePosition = v.InferOutput<typeof RelativePositionSchema>

export const TransitionSchema = v.pipe(
  v.object({
    DurationMillis: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The duration of the live program in seconds.')),
      ]),
    ),
    RelativePosition: v.intersect([
      RelativePositionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The position where this program will be inserted relative to the <code>RelativePosition</code>.',
        ),
      ),
    ]),
    RelativeProgram: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the program that this program will be inserted next to, as defined by <code>RelativePosition</code>.',
          ),
        ),
      ]),
    ),
    ScheduledStartTimeMillis: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the program is scheduled to start, in epoch milliseconds.',
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Defines when the program plays in the schedule. You can set the value to <code>ABSOLUTE</code> or <code>RELATIVE</code>.</p> <p> <code>ABSOLUTE</code> - The program plays at a specific wall clock time. This setting can only be used for channels using the <code>LINEAR</code> <code>PlaybackMode</code>.</p> <p>Note the following considerations when using <code>ABSOLUTE</code> transitions:</p> <p>If the preceding program in the schedule has a duration that extends past the wall clock time, MediaTailor truncates the preceding program on a common segment boundary.</p> <p>If there are gaps in playback, MediaTailor plays the <code>FillerSlate</code> you configured for your linear channel.</p> <p> <code>RELATIVE</code> - The program is inserted into the schedule either before or after a program that you specify via <code>RelativePosition</code>.</p>',
        ),
      ),
    ]),
  }),
  v.description('Program transition configuration.'),
)

export type Transition = v.InferOutput<typeof TransitionSchema>

export const AccessTypeSchema = v.picklist(['S3_SIGV4', 'SECRETS_MANAGER_ACCESS_TOKEN'])

export type AccessType = v.InferOutput<typeof AccessTypeSchema>

export const SecretsManagerAccessTokenConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      HeaderName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the HTTP header used to supply the access token in requests to the source location.',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that contains the access token.',
          ),
        ),
      ]),
      SecretStringKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Secrets Manager <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html#SecretsManager-CreateSecret-request-SecretString.html">SecretString</a> key associated with the access token. MediaTailor uses the key to look up SecretString key and value pair containing the access token.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'AWS Secrets Manager access token configuration parameters. For information about Secrets Manager access token authentication, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-access-configuration-access-token.html">Working with AWS Secrets Manager access token authentication</a>.',
  ),
)

export type SecretsManagerAccessTokenConfiguration = v.InferOutput<
  typeof SecretsManagerAccessTokenConfigurationSchema
>

export const AccessConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AccessType: v.intersect([
        AccessTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
          ),
        ),
      ]),
      SecretsManagerAccessTokenConfiguration: v.intersect([
        SecretsManagerAccessTokenConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('AWS Secrets Manager access token configuration parameters.'),
        ),
      ]),
    }),
  ),
  v.description('Access configuration parameters.'),
)

export type AccessConfiguration = v.InferOutput<typeof AccessConfigurationSchema>

export const DefaultSegmentDeliveryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BaseUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
  ),
)

export type DefaultSegmentDeliveryConfiguration = v.InferOutput<
  typeof DefaultSegmentDeliveryConfigurationSchema
>

export const HttpConfigurationSchema = v.pipe(
  v.object({
    BaseUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
        ),
      ),
    ]),
  }),
  v.description('The HTTP configuration for the source location.'),
)

export type HttpConfiguration = v.InferOutput<typeof HttpConfigurationSchema>

export const SegmentDeliveryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BaseUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The base URL of the host or path of the segment delivery server that you're using to serve segments. This is typically a content delivery network (CDN). The URL can be absolute or relative. To use an absolute URL include the protocol, such as <code>https://example.com/some/path</code>. To use a relative URL specify the relative path, such as <code>/some/path*</code>.",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier used to distinguish between multiple segment delivery configurations in a source location.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The segment delivery configuration settings.'),
)

export type SegmentDeliveryConfiguration = v.InferOutput<typeof SegmentDeliveryConfigurationSchema>

export const ListOfSegmentDeliveryConfigurationSchema = v.array(SegmentDeliveryConfigurationSchema)

export type ListOfSegmentDeliveryConfiguration = v.InferOutput<
  typeof ListOfSegmentDeliveryConfigurationSchema
>

export const CreateSourceLocationResponseSchema = v.partial(
  v.object({
    AccessConfiguration: v.intersect([
      AccessConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        ),
      ),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN to assign to the source location.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the source location was created.')),
    ]),
    DefaultSegmentDeliveryConfiguration: v.intersect([
      DefaultSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The optional configuration for the server that serves segments.'),
      ),
    ]),
    HttpConfiguration: v.intersect([
      HttpConfigurationSchema,
      v.pipe(v.any(), v.description("The source's HTTP package configurations.")),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the source location was last modified.')),
    ]),
    SegmentDeliveryConfigurations: v.intersect([
      ListOfSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
        ),
      ),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the source location.')),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  }),
)

export type CreateSourceLocationResponse = v.InferOutput<typeof CreateSourceLocationResponseSchema>

export const CreateVodSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN to assign to this VOD source.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the VOD source was created.')),
    ]),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('A list of HTTP package configuration parameters for this VOD source.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the VOD source was last modified.')),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name to assign to the source location for this VOD source.'),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
    VodSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the VOD source.')),
    ]),
  }),
)

export type CreateVodSourceResponse = v.InferOutput<typeof CreateVodSourceResponseSchema>

export const DeleteChannelResponseSchema = v.partial(v.object({}))

export type DeleteChannelResponse = v.InferOutput<typeof DeleteChannelResponseSchema>

export const DeleteChannelPolicyResponseSchema = v.partial(v.object({}))

export type DeleteChannelPolicyResponse = v.InferOutput<typeof DeleteChannelPolicyResponseSchema>

export const DeleteLiveSourceResponseSchema = v.partial(v.object({}))

export type DeleteLiveSourceResponse = v.InferOutput<typeof DeleteLiveSourceResponseSchema>

export const DeletePlaybackConfigurationResponseSchema = v.partial(v.object({}))

export type DeletePlaybackConfigurationResponse = v.InferOutput<
  typeof DeletePlaybackConfigurationResponseSchema
>

export const DeletePrefetchScheduleResponseSchema = v.partial(v.object({}))

export type DeletePrefetchScheduleResponse = v.InferOutput<
  typeof DeletePrefetchScheduleResponseSchema
>

export const DeleteProgramResponseSchema = v.partial(v.object({}))

export type DeleteProgramResponse = v.InferOutput<typeof DeleteProgramResponseSchema>

export const DeleteSourceLocationResponseSchema = v.partial(v.object({}))

export type DeleteSourceLocationResponse = v.InferOutput<typeof DeleteSourceLocationResponseSchema>

export const DeleteVodSourceResponseSchema = v.partial(v.object({}))

export type DeleteVodSourceResponse = v.InferOutput<typeof DeleteVodSourceResponseSchema>

export const LogConfigurationForChannelSchema = v.pipe(
  v.partial(
    v.object({
      LogTypes: v.intersect([LogTypesSchema, v.pipe(v.any(), v.description('The log types.'))]),
    }),
  ),
  v.description('The log configuration for the channel.'),
)

export type LogConfigurationForChannel = v.InferOutput<typeof LogConfigurationForChannelSchema>

export const DescribeChannelResponseSchema = v.object({
  Arn: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the channel.'))]),
  ),
  ChannelName: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the channel.'))]),
  ),
  ChannelState: v.optional(
    v.intersect([
      ChannelStateSchema,
      v.pipe(v.any(), v.description('Indicates whether the channel is in a running state or not.')),
    ]),
  ),
  CreationTime: v.optional(
    v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The timestamp of when the channel was created.')),
    ]),
  ),
  FillerSlate: v.optional(
    v.intersect([
      SlateSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the slate used to fill gaps between programs in the schedule.',
        ),
      ),
    ]),
  ),
  LastModifiedTime: v.optional(
    v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The timestamp of when the channel was last modified.')),
    ]),
  ),
  LogConfiguration: v.intersect([
    LogConfigurationForChannelSchema,
    v.pipe(v.any(), v.description('The log configuration for the channel.')),
  ]),
  Outputs: v.optional(
    v.intersect([
      ResponseOutputsSchema,
      v.pipe(v.any(), v.description("The channel's output properties.")),
    ]),
  ),
  PlaybackMode: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description("The channel's playback mode."))]),
  ),
  Tags: v.optional(
    v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags assigned to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  ),
  Tier: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description("The channel's tier."))]),
  ),
})

export type DescribeChannelResponse = v.InferOutput<typeof DescribeChannelResponseSchema>

export const DescribeLiveSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the live source.'))]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the live source was created.'),
      ),
    ]),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(v.any(), v.description('The HTTP package configurations.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the live source was modified.'),
      ),
    ]),
    LiveSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the live source.')),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the source location associated with the live source.'),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  }),
)

export type DescribeLiveSourceResponse = v.InferOutput<typeof DescribeLiveSourceResponseSchema>

export const Long2Schema = v.pipe(v.number(), v.integer())

export type Long2 = v.InferOutput<typeof Long2Schema>

export const DescribeProgramResponseSchema = v.partial(
  v.object({
    AdBreaks: v.intersect([
      ListOfAdBreakSchema,
      v.pipe(v.any(), v.description('The ad break configuration settings.')),
    ]),
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the program.'))]),
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the channel that the program belongs to.')),
    ]),
    ClipRange: v.intersect([
      ClipRangeSchema,
      v.pipe(v.any(), v.description('The clip range configuration settings.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The timestamp of when the program was created.')),
    ]),
    DurationMillis: v.intersect([
      Long2Schema,
      v.pipe(v.any(), v.description('The duration of the live program in milliseconds.')),
    ]),
    LiveSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the LiveSource for this Program.')),
    ]),
    ProgramName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the program.')),
    ]),
    ScheduledStartTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time that the program is scheduled to start in ISO 8601 format and Coordinated Universal Time (UTC). For example, the value 2021-03-27T17:48:16.751Z represents March 27, 2021 at 17:48:16.751 UTC.',
        ),
      ),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The source location name.')),
    ]),
    VodSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The name that's used to refer to a VOD source.")),
    ]),
  }),
)

export type DescribeProgramResponse = v.InferOutput<typeof DescribeProgramResponseSchema>

export const DescribeSourceLocationResponseSchema = v.partial(
  v.object({
    AccessConfiguration: v.intersect([
      AccessConfigurationSchema,
      v.pipe(v.any(), v.description('The access configuration for the source location.')),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the source location.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the source location was created.'),
      ),
    ]),
    DefaultSegmentDeliveryConfiguration: v.intersect([
      DefaultSegmentDeliveryConfigurationSchema,
      v.pipe(v.any(), v.description('The default segment delivery configuration settings.')),
    ]),
    HttpConfiguration: v.intersect([
      HttpConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The HTTP package configuration settings for the source location.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the source location was last modified.'),
      ),
    ]),
    SegmentDeliveryConfigurations: v.intersect([
      ListOfSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the segment delivery configurations associated with this resource.',
        ),
      ),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the source location.')),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  }),
)

export type DescribeSourceLocationResponse = v.InferOutput<
  typeof DescribeSourceLocationResponseSchema
>

export const DescribeVodSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the VOD source.'))]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the VOD source was created.'),
      ),
    ]),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(v.any(), v.description('The HTTP package configurations.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The last modified time of the VOD source.')),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the source location associated with the VOD source.'),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
    VodSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the VOD source.')),
    ]),
  }),
)

export type DescribeVodSourceResponse = v.InferOutput<typeof DescribeVodSourceResponseSchema>

export const GetChannelPolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM policy for the channel. IAM policies are used to control access to your channel.',
        ),
      ),
    ]),
  }),
)

export type GetChannelPolicyResponse = v.InferOutput<typeof GetChannelPolicyResponseSchema>

export const ScheduleAdBreakSchema = v.pipe(
  v.partial(
    v.object({
      ApproximateDurationSeconds: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The approximate duration of the ad break, in seconds.')),
      ]),
      ApproximateStartTime: v.intersect([
        TimestampUnixSchema,
        v.pipe(v.any(), v.description('The approximate time that the ad will start playing.')),
      ]),
      SourceLocationName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the source location containing the VOD source used for the ad break.',
          ),
        ),
      ]),
      VodSourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the VOD source used for the ad break.')),
      ]),
    }),
  ),
  v.description("The schedule's ad break properties."),
)

export type ScheduleAdBreak = v.InferOutput<typeof ScheduleAdBreakSchema>

export const ListOfScheduleAdBreakSchema = v.array(ScheduleAdBreakSchema)

export type ListOfScheduleAdBreak = v.InferOutput<typeof ListOfScheduleAdBreakSchema>

export const ScheduleEntryTypeSchema = v.picklist(['PROGRAM', 'FILLER_SLATE'])

export type ScheduleEntryType = v.InferOutput<typeof ScheduleEntryTypeSchema>

export const ScheduleEntrySchema = v.pipe(
  v.object({
    ApproximateDurationSeconds: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The approximate duration of this program, in seconds.')),
      ]),
    ),
    ApproximateStartTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(v.any(), v.description('The approximate time that the program will start playing.')),
      ]),
    ),
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the program.'))]),
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the channel that uses this schedule.')),
    ]),
    LiveSourceName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the live source used for the program.')),
      ]),
    ),
    ProgramName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the program.')),
    ]),
    ScheduleAdBreaks: v.optional(
      v.intersect([
        ListOfScheduleAdBreakSchema,
        v.pipe(v.any(), v.description("The schedule's ad break properties.")),
      ]),
    ),
    ScheduleEntryType: v.optional(
      v.intersect([
        ScheduleEntryTypeSchema,
        v.pipe(v.any(), v.description('The type of schedule entry.')),
      ]),
    ),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the source location.')),
    ]),
    VodSourceName: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the VOD source.'))]),
    ),
  }),
  v.description('The properties for a schedule.'),
)

export type ScheduleEntry = v.InferOutput<typeof ScheduleEntrySchema>

export const ListOfScheduleEntrySchema = v.array(ScheduleEntrySchema)

export type ListOfScheduleEntry = v.InferOutput<typeof ListOfScheduleEntrySchema>

export const GetChannelScheduleResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfScheduleEntrySchema,
      v.pipe(v.any(), v.description('A list of schedule entries for the channel.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type GetChannelScheduleResponse = v.InferOutput<typeof GetChannelScheduleResponseSchema>

export const ModeSchema = v.picklist(['OFF', 'BEHIND_LIVE_EDGE'])

export type Mode = v.InferOutput<typeof ModeSchema>

export const AvailSuppressionSchema = v.pipe(
  v.partial(
    v.object({
      Mode: v.intersect([
        ModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
  ),
)

export type AvailSuppression = v.InferOutput<typeof AvailSuppressionSchema>

export const BumperSchema = v.pipe(
  v.partial(
    v.object({
      EndUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL for the end bumper asset.')),
      ]),
      StartUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL for the start bumper asset.')),
      ]),
    }),
  ),
  v.description(
    'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
  ),
)

export type Bumper = v.InferOutput<typeof BumperSchema>

export const CdnConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AdSegmentUrlPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
          ),
        ),
      ]),
      ContentSegmentUrlPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
  ),
)

export type CdnConfiguration = v.InferOutput<typeof CdnConfigurationSchema>

export const ConfigurationAliasesResponseSchema = v.pipe(
  v.record(v.string(), MapOfStringSchema),
  v.description('The predefined aliases for dynamic variables.'),
)

export type ConfigurationAliasesResponse = v.InferOutput<typeof ConfigurationAliasesResponseSchema>

export const OriginManifestTypeSchema = v.picklist(['SINGLE_PERIOD', 'MULTI_PERIOD'])

export type OriginManifestType = v.InferOutput<typeof OriginManifestTypeSchema>

export const DashConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ManifestEndpointPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL generated by MediaTailor to initiate a playback session. The session uses server-side reporting. This setting is ignored in PUT operations.',
          ),
        ),
      ]),
      MpdLocation: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
          ),
        ),
      ]),
      OriginManifestType: v.intersect([
        OriginManifestTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration for DASH content.'),
)

export type DashConfiguration = v.InferOutput<typeof DashConfigurationSchema>

export const HlsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ManifestEndpointPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that is used to initiate a playback session for devices that support Apple HLS. The session uses server-side reporting.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration for HLS content.'),
)

export type HlsConfiguration = v.InferOutput<typeof HlsConfigurationSchema>

export const LivePreRollConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AdDecisionServerUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
          ),
        ),
      ]),
      MaxDurationSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration for pre-roll ad insertion.'),
)

export type LivePreRollConfiguration = v.InferOutput<typeof LivePreRollConfigurationSchema>

export const LogConfigurationSchema = v.pipe(
  v.object({
    PercentEnabled: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and <code>percentEnabled</code> is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
        ),
      ),
    ]),
  }),
  v.description('Returns Amazon CloudWatch log settings for a playback configuration.'),
)

export type LogConfiguration = v.InferOutput<typeof LogConfigurationSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AdMarkerPassthroughSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Enables ad marker passthrough for your configuration.')),
      ]),
    }),
  ),
  v.description(
    '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
  ),
)

export type AdMarkerPassthrough = v.InferOutput<typeof AdMarkerPassthroughSchema>

export const ManifestProcessingRulesSchema = v.pipe(
  v.partial(
    v.object({
      AdMarkerPassthrough: v.intersect([
        AdMarkerPassthroughSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
  ),
)

export type ManifestProcessingRules = v.InferOutput<typeof ManifestProcessingRulesSchema>

export const IntegerMin1Schema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type IntegerMin1 = v.InferOutput<typeof IntegerMin1Schema>

export const GetPlaybackConfigurationResponseSchema = v.partial(
  v.object({
    AdDecisionServerUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
        ),
      ),
    ]),
    AvailSuppression: v.intersect([
      AvailSuppressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        ),
      ),
    ]),
    Bumper: v.intersect([
      BumperSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        ),
      ),
    ]),
    CdnConfiguration: v.intersect([
      CdnConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        ),
      ),
    ]),
    ConfigurationAliases: v.intersect([
      ConfigurationAliasesResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
        ),
      ),
    ]),
    DashConfiguration: v.intersect([
      DashConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for DASH content.')),
    ]),
    HlsConfiguration: v.intersect([
      HlsConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for HLS content.')),
    ]),
    LivePreRollConfiguration: v.intersect([
      LivePreRollConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for pre-roll ad insertion.')),
    ]),
    LogConfiguration: v.intersect([
      LogConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon CloudWatch log settings for a playback configuration.'),
      ),
    ]),
    ManifestProcessingRules: v.intersect([
      ManifestProcessingRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier for the playback configuration.')),
    ]),
    PersonalizationThresholdSeconds: v.intersect([
      IntegerMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        ),
      ),
    ]),
    PlaybackConfigurationArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) for the playback configuration.'),
      ),
    ]),
    PlaybackEndpointPrefix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor. This session will use server-side reporting.',
        ),
      ),
    ]),
    SessionInitializationEndpointPrefix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL that the player uses to initialize a session that uses client-side reporting.',
        ),
      ),
    ]),
    SlateAdUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags assigned to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
    TranscodeProfileName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        ),
      ),
    ]),
    VideoContentSourceUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        ),
      ),
    ]),
  }),
)

export type GetPlaybackConfigurationResponse = v.InferOutput<
  typeof GetPlaybackConfigurationResponseSchema
>

export const GetPrefetchScheduleResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the prefetch schedule.')),
    ]),
    Consumption: v.intersect([
      PrefetchConsumptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
        ),
      ),
    ]),
    PlaybackConfigurationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the playback configuration to create the prefetch schedule for.',
        ),
      ),
    ]),
    Retrieval: v.intersect([
      PrefetchRetrievalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
        ),
      ),
    ]),
    StreamId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
        ),
      ),
    ]),
  }),
)

export type GetPrefetchScheduleResponse = v.InferOutput<typeof GetPrefetchScheduleResponseSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const AlertSchema = v.pipe(
  v.object({
    AlertCode: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The code for the alert. For example, <code>NOT_PROCESSED</code>.'),
      ),
    ]),
    AlertMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If an alert is generated for a resource, an explanation of the reason for the alert.',
        ),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The timestamp when the alert was last modified.')),
    ]),
    RelatedResourceArns: v.intersect([
      ListOfStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) related to this alert.')),
    ]),
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
  }),
  v.description('Alert configuration parameters.'),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const ListOfAlertSchema = v.array(AlertSchema)

export type ListOfAlert = v.InferOutput<typeof ListOfAlertSchema>

export const ListAlertsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfAlertSchema,
      v.pipe(v.any(), v.description('A list of alerts that are associated with this resource.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListAlertsResponse = v.InferOutput<typeof ListAlertsResponseSchema>

export const ChannelSchema = v.pipe(
  v.object({
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the channel.'))]),
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the channel.')),
    ]),
    ChannelState: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Returns the state whether the channel is running or not.')),
    ]),
    CreationTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(v.any(), v.description('The timestamp of when the channel was created.')),
      ]),
    ),
    FillerSlate: v.optional(
      v.intersect([
        SlateSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
          ),
        ),
      ]),
    ),
    LastModifiedTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(v.any(), v.description('The timestamp of when the channel was last modified.')),
      ]),
    ),
    LogConfiguration: v.intersect([
      LogConfigurationForChannelSchema,
      v.pipe(v.any(), v.description('The log configuration.')),
    ]),
    Outputs: v.intersect([
      ResponseOutputsSchema,
      v.pipe(v.any(), v.description("The channel's output properties.")),
    ]),
    PlaybackMode: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          ),
        ),
      ]),
    ),
    Tier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tier for this channel. STANDARD tier channels can contain live programs.',
        ),
      ),
    ]),
  }),
  v.description(
    'The configuration parameters for a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
  ),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ListOfChannelSchema = v.array(ChannelSchema)

export type ListOfChannel = v.InferOutput<typeof ListOfChannelSchema>

export const ListChannelsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfChannelSchema,
      v.pipe(v.any(), v.description('A list of channels that are associated with this account.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const LiveSourceSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN for the live source.')),
    ]),
    CreationTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that indicates when the live source was created.'),
        ),
      ]),
    ),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(v.any(), v.description('The HTTP package configurations for the live source.')),
    ]),
    LastModifiedTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that indicates when the live source was last modified.'),
        ),
      ]),
    ),
    LiveSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The name that's used to refer to a live source.")),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the source location.')),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Live source configuration parameters.'),
)

export type LiveSource = v.InferOutput<typeof LiveSourceSchema>

export const ListOfLiveSourceSchema = v.array(LiveSourceSchema)

export type ListOfLiveSource = v.InferOutput<typeof ListOfLiveSourceSchema>

export const ListLiveSourcesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfLiveSourceSchema,
      v.pipe(v.any(), v.description('Lists the live sources.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListLiveSourcesResponse = v.InferOutput<typeof ListLiveSourcesResponseSchema>

export const PlaybackConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AdDecisionServerUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
          ),
        ),
      ]),
      AvailSuppression: v.intersect([
        AvailSuppressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
          ),
        ),
      ]),
      Bumper: v.intersect([
        BumperSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
          ),
        ),
      ]),
      CdnConfiguration: v.intersect([
        CdnConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
          ),
        ),
      ]),
      ConfigurationAliases: v.intersect([
        ConfigurationAliasesResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
          ),
        ),
      ]),
      DashConfiguration: v.intersect([
        DashConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for a DASH source.')),
      ]),
      HlsConfiguration: v.intersect([
        HlsConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for HLS content.')),
      ]),
      LivePreRollConfiguration: v.intersect([
        LivePreRollConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for pre-roll ad insertion.')),
      ]),
      LogConfiguration: v.intersect([
        LogConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon CloudWatch log settings for a playback configuration.'),
        ),
      ]),
      ManifestProcessingRules: v.intersect([
        ManifestProcessingRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the playback configuration.')),
      ]),
      PersonalizationThresholdSeconds: v.intersect([
        IntegerMin1Schema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
          ),
        ),
      ]),
      PlaybackConfigurationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the playback configuration.'),
        ),
      ]),
      PlaybackEndpointPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor.',
          ),
        ),
      ]),
      SessionInitializationEndpointPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that the player uses to initialize a session that uses client-side reporting.',
          ),
        ),
      ]),
      SlateAdUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL for a video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
          ),
        ),
      ]),
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          ),
        ),
      ]),
      TranscodeProfileName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
          ),
        ),
      ]),
      VideoContentSourceUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
  ),
)

export type PlaybackConfiguration = v.InferOutput<typeof PlaybackConfigurationSchema>

export const ListOfPlaybackConfigurationSchema = v.array(PlaybackConfigurationSchema)

export type ListOfPlaybackConfiguration = v.InferOutput<typeof ListOfPlaybackConfigurationSchema>

export const ListPlaybackConfigurationsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfPlaybackConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Array of playback configurations. This might be all the available configurations or a subset, depending on the settings that you provide and the total number of configurations stored.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the GET list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListPlaybackConfigurationsResponse = v.InferOutput<
  typeof ListPlaybackConfigurationsResponseSchema
>

export const PrefetchScheduleSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the prefetch schedule.')),
    ]),
    Consumption: v.intersect([
      PrefetchConsumptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
        ),
      ),
    ]),
    PlaybackConfigurationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the playback configuration to create the prefetch schedule for.',
        ),
      ),
    ]),
    Retrieval: v.intersect([
      PrefetchRetrievalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
        ),
      ),
    ]),
    StreamId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
  ),
)

export type PrefetchSchedule = v.InferOutput<typeof PrefetchScheduleSchema>

export const ListOfPrefetchScheduleSchema = v.array(PrefetchScheduleSchema)

export type ListOfPrefetchSchedule = v.InferOutput<typeof ListOfPrefetchScheduleSchema>

export const ListPrefetchSchedulesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfPrefetchScheduleSchema,
      v.pipe(
        v.any(),
        v.description(
          "Lists the prefetch schedules. An empty <code>Items</code> list doesn't mean there aren't more items to fetch, just that that page was empty.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListPrefetchSchedulesResponse = v.InferOutput<
  typeof ListPrefetchSchedulesResponseSchema
>

export const SourceLocationSchema = v.pipe(
  v.object({
    AccessConfiguration: v.optional(
      v.intersect([
        AccessConfigurationSchema,
        v.pipe(v.any(), v.description('The access configuration for the source location.')),
      ]),
    ),
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN of the SourceLocation.')),
    ]),
    CreationTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that indicates when the source location was created.'),
        ),
      ]),
    ),
    DefaultSegmentDeliveryConfiguration: v.optional(
      v.intersect([
        DefaultSegmentDeliveryConfigurationSchema,
        v.pipe(v.any(), v.description('The default segment delivery configuration.')),
      ]),
    ),
    HttpConfiguration: v.intersect([
      HttpConfigurationSchema,
      v.pipe(v.any(), v.description('The HTTP configuration for the source location.')),
    ]),
    LastModifiedTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that indicates when the source location was last modified.'),
        ),
      ]),
    ),
    SegmentDeliveryConfigurations: v.optional(
      v.intersect([
        ListOfSegmentDeliveryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The segment delivery configurations for the source location.'),
        ),
      ]),
    ),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the source location.')),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
  ),
)

export type SourceLocation = v.InferOutput<typeof SourceLocationSchema>

export const ListOfSourceLocationSchema = v.array(SourceLocationSchema)

export type ListOfSourceLocation = v.InferOutput<typeof ListOfSourceLocationSchema>

export const ListSourceLocationsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfSourceLocationSchema,
      v.pipe(v.any(), v.description('A list of source locations.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListSourceLocationsResponse = v.InferOutput<typeof ListSourceLocationsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const VodSourceSchema = v.pipe(
  v.object({
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN for the VOD source.'))]),
    CreationTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that indicates when the VOD source was created.'),
        ),
      ]),
    ),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(v.any(), v.description('The HTTP package configurations for the VOD source.')),
    ]),
    LastModifiedTime: v.optional(
      v.intersect([
        TimestampUnixSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp that indicates when the VOD source was last modified.'),
        ),
      ]),
    ),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the source location that the VOD source is associated with.'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          ),
        ),
      ]),
    ),
    VodSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the VOD source.')),
    ]),
  }),
  v.description('VOD source configuration parameters.'),
)

export type VodSource = v.InferOutput<typeof VodSourceSchema>

export const ListOfVodSourceSchema = v.array(VodSourceSchema)

export type ListOfVodSource = v.InferOutput<typeof ListOfVodSourceSchema>

export const ListVodSourcesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfVodSourceSchema,
      v.pipe(v.any(), v.description('Lists the VOD sources.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListVodSourcesResponse = v.InferOutput<typeof ListVodSourcesResponseSchema>

export const PutChannelPolicyResponseSchema = v.partial(v.object({}))

export type PutChannelPolicyResponse = v.InferOutput<typeof PutChannelPolicyResponseSchema>

export const PutPlaybackConfigurationResponseSchema = v.partial(
  v.object({
    AdDecisionServerUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
        ),
      ),
    ]),
    AvailSuppression: v.intersect([
      AvailSuppressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        ),
      ),
    ]),
    Bumper: v.intersect([
      BumperSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        ),
      ),
    ]),
    CdnConfiguration: v.intersect([
      CdnConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        ),
      ),
    ]),
    ConfigurationAliases: v.intersect([
      ConfigurationAliasesResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
        ),
      ),
    ]),
    DashConfiguration: v.intersect([
      DashConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for DASH content.')),
    ]),
    HlsConfiguration: v.intersect([
      HlsConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for HLS content.')),
    ]),
    LivePreRollConfiguration: v.intersect([
      LivePreRollConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for pre-roll ad insertion.')),
    ]),
    LogConfiguration: v.intersect([
      LogConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon CloudWatch log settings for a playback configuration.'),
      ),
    ]),
    ManifestProcessingRules: v.intersect([
      ManifestProcessingRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier for the playback configuration.')),
    ]),
    PersonalizationThresholdSeconds: v.intersect([
      IntegerMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        ),
      ),
    ]),
    PlaybackConfigurationArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) associated with the playback configuration.'),
      ),
    ]),
    PlaybackEndpointPrefix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The playback endpoint prefix associated with the playback configuration.'),
      ),
    ]),
    SessionInitializationEndpointPrefix: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The session initialization endpoint prefix associated with the playback configuration.',
        ),
      ),
    ]),
    SlateAdUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
    TranscodeProfileName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        ),
      ),
    ]),
    VideoContentSourceUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        ),
      ),
    ]),
  }),
)

export type PutPlaybackConfigurationResponse = v.InferOutput<
  typeof PutPlaybackConfigurationResponseSchema
>

export const StartChannelResponseSchema = v.partial(v.object({}))

export type StartChannelResponse = v.InferOutput<typeof StartChannelResponseSchema>

export const StopChannelResponseSchema = v.partial(v.object({}))

export type StopChannelResponse = v.InferOutput<typeof StopChannelResponseSchema>

export const UpdateChannelResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) associated with the channel.')),
    ]),
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the channel.')),
    ]),
    ChannelState: v.intersect([
      ChannelStateSchema,
      v.pipe(v.any(), v.description('Returns the state whether the channel is running or not.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The timestamp of when the channel was created.')),
    ]),
    FillerSlate: v.intersect([
      SlateSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
        ),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the channel was last modified.'),
      ),
    ]),
    Outputs: v.intersect([
      ResponseOutputsSchema,
      v.pipe(v.any(), v.description("The channel's output properties.")),
    ]),
    PlaybackMode: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
        ),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
    Tier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The tier associated with this Channel.')),
    ]),
  }),
)

export type UpdateChannelResponse = v.InferOutput<typeof UpdateChannelResponseSchema>

export const UpdateLiveSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) associated with this live source.'),
      ),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the live source was created.'),
      ),
    ]),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('A list of HTTP package configurations for the live source on this account.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the live source was last modified.'),
      ),
    ]),
    LiveSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the live source.')),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the source location associated with the live source.'),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  }),
)

export type UpdateLiveSourceResponse = v.InferOutput<typeof UpdateLiveSourceResponseSchema>

export const UpdateProgramResponseSchema = v.partial(
  v.object({
    AdBreaks: v.intersect([
      ListOfAdBreakSchema,
      v.pipe(v.any(), v.description('The ad break configuration settings.')),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ARN to assign to the program.')),
    ]),
    ChannelName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the channel for this program.')),
    ]),
    ClipRange: v.intersect([
      ClipRangeSchema,
      v.pipe(v.any(), v.description('The clip range configuration settings.')),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The time the program was created.')),
    ]),
    DurationMillis: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The duration of the live program in milliseconds.')),
    ]),
    LiveSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the LiveSource for this Program.')),
    ]),
    ProgramName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to this program.')),
    ]),
    ScheduledStartTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(v.any(), v.description('The scheduled start time for this Program.')),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name to assign to the source location for this program.')),
    ]),
    VodSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The name that's used to refer to a VOD source.")),
    ]),
  }),
)

export type UpdateProgramResponse = v.InferOutput<typeof UpdateProgramResponseSchema>

export const UpdateProgramTransitionSchema = v.pipe(
  v.partial(
    v.object({
      DurationMillis: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The duration of the live program in seconds.')),
      ]),
      ScheduledStartTimeMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the program is scheduled to start, in epoch milliseconds.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Program transition configuration.'),
)

export type UpdateProgramTransition = v.InferOutput<typeof UpdateProgramTransitionSchema>

export const UpdateSourceLocationResponseSchema = v.partial(
  v.object({
    AccessConfiguration: v.intersect([
      AccessConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        ),
      ),
    ]),
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) associated with the source location.'),
      ),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the source location was created.'),
      ),
    ]),
    DefaultSegmentDeliveryConfiguration: v.intersect([
      DefaultSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The optional configuration for the host server that serves segments.'),
      ),
    ]),
    HttpConfiguration: v.intersect([
      HttpConfigurationSchema,
      v.pipe(v.any(), v.description('The HTTP configuration for the source location.')),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the source location was last modified.'),
      ),
    ]),
    SegmentDeliveryConfigurations: v.intersect([
      ListOfSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
        ),
      ),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the source location.')),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  }),
)

export type UpdateSourceLocationResponse = v.InferOutput<typeof UpdateSourceLocationResponseSchema>

export const UpdateVodSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) associated with the VOD source.'),
      ),
    ]),
    CreationTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the VOD source was created.'),
      ),
    ]),
    HttpPackageConfigurations: v.intersect([
      HttpPackageConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('A list of HTTP package configurations for the VOD source on this account.'),
      ),
    ]),
    LastModifiedTime: v.intersect([
      TimestampUnixSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that indicates when the VOD source was last modified.'),
      ),
    ]),
    SourceLocationName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the source location associated with the VOD source.'),
      ),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
    VodSourceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the VOD source.')),
    ]),
  }),
)

export type UpdateVodSourceResponse = v.InferOutput<typeof UpdateVodSourceResponseSchema>

export const ConfigurationAliasesRequestSchema = v.pipe(
  v.record(v.string(), MapOfStringSchema),
  v.description('The predefined aliases for dynamic variables.'),
)

export type ConfigurationAliasesRequest = v.InferOutput<typeof ConfigurationAliasesRequestSchema>

export const ConfigureLogsForChannelRequestSchema = v.object({
  ChannelName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the channel.')),
  ]),
  LogTypes: v.intersect([
    LogTypesSchema,
    v.pipe(v.any(), v.description('The types of logs to collect.')),
  ]),
})

export type ConfigureLogsForChannelRequest = v.InferOutput<
  typeof ConfigureLogsForChannelRequestSchema
>

export const ConfigureLogsForPlaybackConfigurationRequestSchema = v.pipe(
  v.object({
    PercentEnabled: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
        ),
      ),
    ]),
    PlaybackConfigurationName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the playback configuration.')),
    ]),
  }),
  v.description('Configures Amazon CloudWatch log settings for a playback configuration.'),
)

export type ConfigureLogsForPlaybackConfigurationRequest = v.InferOutput<
  typeof ConfigureLogsForPlaybackConfigurationRequestSchema
>

export const RequestOutputsSchema = v.pipe(
  v.array(RequestOutputItemSchema),
  v.description('An object that represents an object in the CreateChannel request.'),
)

export type RequestOutputs = v.InferOutput<typeof RequestOutputsSchema>

export const PlaybackModeSchema = v.picklist(['LOOP', 'LINEAR'])

export type PlaybackMode = v.InferOutput<typeof PlaybackModeSchema>

export const TierSchema = v.picklist(['BASIC', 'STANDARD'])

export type Tier = v.InferOutput<typeof TierSchema>

export const CreateChannelRequestSchema = v.object({
  FillerSlate: v.optional(
    v.intersect([
      SlateSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
        ),
      ),
    ]),
  ),
  Outputs: v.intersect([
    RequestOutputsSchema,
    v.pipe(v.any(), v.description("The channel's output properties.")),
  ]),
  PlaybackMode: v.intersect([
    PlaybackModeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  ),
  Tier: v.optional(
    v.intersect([TierSchema, v.pipe(v.any(), v.description('The tier of the channel.'))]),
  ),
})

export type CreateChannelRequest = v.InferOutput<typeof CreateChannelRequestSchema>

export const CreateLiveSourceRequestSchema = v.object({
  HttpPackageConfigurations: v.intersect([
    HttpPackageConfigurationsSchema,
    v.pipe(
      v.any(),
      v.description('A list of HTTP package configuration parameters for this live source.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateLiveSourceRequest = v.InferOutput<typeof CreateLiveSourceRequestSchema>

export const CreatePrefetchScheduleRequestSchema = v.object({
  Consumption: v.intersect([
    PrefetchConsumptionSchema,
    v.pipe(
      v.any(),
      v.description(
        "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
      ),
    ),
  ]),
  Retrieval: v.intersect([
    PrefetchRetrievalSchema,
    v.pipe(
      v.any(),
      v.description(
        'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
      ),
    ),
  ]),
  StreamId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
        ),
      ),
    ]),
  ),
})

export type CreatePrefetchScheduleRequest = v.InferOutput<
  typeof CreatePrefetchScheduleRequestSchema
>

export const ScheduleConfigurationSchema = v.pipe(
  v.object({
    ClipRange: v.optional(
      v.intersect([
        ClipRangeSchema,
        v.pipe(v.any(), v.description('Program clip range configuration.')),
      ]),
    ),
    Transition: v.intersect([
      TransitionSchema,
      v.pipe(v.any(), v.description('Program transition configurations.')),
    ]),
  }),
  v.description(
    'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
  ),
)

export type ScheduleConfiguration = v.InferOutput<typeof ScheduleConfigurationSchema>

export const CreateProgramRequestSchema = v.object({
  AdBreaks: v.optional(
    v.intersect([
      ListOfAdBreakSchema,
      v.pipe(v.any(), v.description('The ad break configuration settings.')),
    ]),
  ),
  LiveSourceName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the LiveSource for this Program.')),
    ]),
  ),
  ScheduleConfiguration: v.intersect([
    ScheduleConfigurationSchema,
    v.pipe(v.any(), v.description('The schedule configuration settings.')),
  ]),
  SourceLocationName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the source location.')),
  ]),
  VodSourceName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The name that's used to refer to a VOD source.")),
    ]),
  ),
})

export type CreateProgramRequest = v.InferOutput<typeof CreateProgramRequestSchema>

export const CreateSourceLocationRequestSchema = v.object({
  AccessConfiguration: v.optional(
    v.intersect([
      AccessConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        ),
      ),
    ]),
  ),
  DefaultSegmentDeliveryConfiguration: v.optional(
    v.intersect([
      DefaultSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The optional configuration for the server that serves segments.'),
      ),
    ]),
  ),
  HttpConfiguration: v.intersect([
    HttpConfigurationSchema,
    v.pipe(v.any(), v.description("The source's HTTP package configurations.")),
  ]),
  SegmentDeliveryConfigurations: v.optional(
    v.intersect([
      ListOfSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the segment delivery configurations associated with this resource.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateSourceLocationRequest = v.InferOutput<typeof CreateSourceLocationRequestSchema>

export const CreateVodSourceRequestSchema = v.object({
  HttpPackageConfigurations: v.intersect([
    HttpPackageConfigurationsSchema,
    v.pipe(
      v.any(),
      v.description('A list of HTTP package configuration parameters for this VOD source.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateVodSourceRequest = v.InferOutput<typeof CreateVodSourceRequestSchema>

export const DashConfigurationForPutSchema = v.pipe(
  v.partial(
    v.object({
      MpdLocation: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
          ),
        ),
      ]),
      OriginManifestType: v.intersect([
        OriginManifestTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration for DASH PUT operations.'),
)

export type DashConfigurationForPut = v.InferOutput<typeof DashConfigurationForPutSchema>

export const DeleteChannelPolicyRequestSchema = v.partial(v.object({}))

export type DeleteChannelPolicyRequest = v.InferOutput<typeof DeleteChannelPolicyRequestSchema>

export const DeleteChannelRequestSchema = v.partial(v.object({}))

export type DeleteChannelRequest = v.InferOutput<typeof DeleteChannelRequestSchema>

export const DeleteLiveSourceRequestSchema = v.partial(v.object({}))

export type DeleteLiveSourceRequest = v.InferOutput<typeof DeleteLiveSourceRequestSchema>

export const DeletePlaybackConfigurationRequestSchema = v.partial(v.object({}))

export type DeletePlaybackConfigurationRequest = v.InferOutput<
  typeof DeletePlaybackConfigurationRequestSchema
>

export const DeletePrefetchScheduleRequestSchema = v.partial(v.object({}))

export type DeletePrefetchScheduleRequest = v.InferOutput<
  typeof DeletePrefetchScheduleRequestSchema
>

export const DeleteProgramRequestSchema = v.partial(v.object({}))

export type DeleteProgramRequest = v.InferOutput<typeof DeleteProgramRequestSchema>

export const DeleteSourceLocationRequestSchema = v.partial(v.object({}))

export type DeleteSourceLocationRequest = v.InferOutput<typeof DeleteSourceLocationRequestSchema>

export const DeleteVodSourceRequestSchema = v.partial(v.object({}))

export type DeleteVodSourceRequest = v.InferOutput<typeof DeleteVodSourceRequestSchema>

export const DescribeChannelRequestSchema = v.partial(v.object({}))

export type DescribeChannelRequest = v.InferOutput<typeof DescribeChannelRequestSchema>

export const DescribeLiveSourceRequestSchema = v.partial(v.object({}))

export type DescribeLiveSourceRequest = v.InferOutput<typeof DescribeLiveSourceRequestSchema>

export const DescribeProgramRequestSchema = v.partial(v.object({}))

export type DescribeProgramRequest = v.InferOutput<typeof DescribeProgramRequestSchema>

export const DescribeSourceLocationRequestSchema = v.partial(v.object({}))

export type DescribeSourceLocationRequest = v.InferOutput<
  typeof DescribeSourceLocationRequestSchema
>

export const DescribeVodSourceRequestSchema = v.partial(v.object({}))

export type DescribeVodSourceRequest = v.InferOutput<typeof DescribeVodSourceRequestSchema>

export const GetChannelPolicyRequestSchema = v.partial(v.object({}))

export type GetChannelPolicyRequest = v.InferOutput<typeof GetChannelPolicyRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetChannelScheduleRequestSchema = v.partial(v.object({}))

export type GetChannelScheduleRequest = v.InferOutput<typeof GetChannelScheduleRequestSchema>

export const GetPlaybackConfigurationRequestSchema = v.partial(v.object({}))

export type GetPlaybackConfigurationRequest = v.InferOutput<
  typeof GetPlaybackConfigurationRequestSchema
>

export const GetPrefetchScheduleRequestSchema = v.partial(v.object({}))

export type GetPrefetchScheduleRequest = v.InferOutput<typeof GetPrefetchScheduleRequestSchema>

export const ListAlertsRequestSchema = v.partial(v.object({}))

export type ListAlertsRequest = v.InferOutput<typeof ListAlertsRequestSchema>

export const ListChannelsRequestSchema = v.partial(v.object({}))

export type ListChannelsRequest = v.InferOutput<typeof ListChannelsRequestSchema>

export const ListLiveSourcesRequestSchema = v.partial(v.object({}))

export type ListLiveSourcesRequest = v.InferOutput<typeof ListLiveSourcesRequestSchema>

export const ListPlaybackConfigurationsRequestSchema = v.partial(v.object({}))

export type ListPlaybackConfigurationsRequest = v.InferOutput<
  typeof ListPlaybackConfigurationsRequestSchema
>

export const IntegerMin1Max100Schema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type IntegerMin1Max100 = v.InferOutput<typeof IntegerMin1Max100Schema>

export const ListPrefetchSchedulesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      IntegerMin1Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
        ),
      ),
    ]),
    StreamId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
        ),
      ),
    ]),
  }),
)

export type ListPrefetchSchedulesRequest = v.InferOutput<typeof ListPrefetchSchedulesRequestSchema>

export const ListSourceLocationsRequestSchema = v.partial(v.object({}))

export type ListSourceLocationsRequest = v.InferOutput<typeof ListSourceLocationsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListVodSourcesRequestSchema = v.partial(v.object({}))

export type ListVodSourcesRequest = v.InferOutput<typeof ListVodSourcesRequestSchema>

export const PutChannelPolicyRequestSchema = v.object({
  Policy: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('Adds an IAM role that determines the permissions of your channel.'),
    ),
  ]),
})

export type PutChannelPolicyRequest = v.InferOutput<typeof PutChannelPolicyRequestSchema>

export const PutPlaybackConfigurationRequestSchema = v.object({
  AdDecisionServerUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
        ),
      ),
    ]),
  ),
  AvailSuppression: v.optional(
    v.intersect([
      AvailSuppressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        ),
      ),
    ]),
  ),
  Bumper: v.optional(
    v.intersect([
      BumperSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        ),
      ),
    ]),
  ),
  CdnConfiguration: v.optional(
    v.intersect([
      CdnConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        ),
      ),
    ]),
  ),
  ConfigurationAliases: v.optional(
    v.intersect([
      ConfigurationAliasesRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
        ),
      ),
    ]),
  ),
  DashConfiguration: v.optional(
    v.intersect([
      DashConfigurationForPutSchema,
      v.pipe(v.any(), v.description('The configuration for DASH content.')),
    ]),
  ),
  LivePreRollConfiguration: v.optional(
    v.intersect([
      LivePreRollConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for pre-roll ad insertion.')),
    ]),
  ),
  ManifestProcessingRules: v.optional(
    v.intersect([
      ManifestProcessingRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier for the playback configuration.')),
  ]),
  PersonalizationThresholdSeconds: v.optional(
    v.intersect([
      IntegerMin1Schema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        ),
      ),
    ]),
  ),
  SlateAdUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ]),
  ),
  TranscodeProfileName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        ),
      ),
    ]),
  ),
  VideoContentSourceUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        ),
      ),
    ]),
  ),
})

export type PutPlaybackConfigurationRequest = v.InferOutput<
  typeof PutPlaybackConfigurationRequestSchema
>

export const StartChannelRequestSchema = v.partial(v.object({}))

export type StartChannelRequest = v.InferOutput<typeof StartChannelRequestSchema>

export const StopChannelRequestSchema = v.partial(v.object({}))

export type StopChannelRequest = v.InferOutput<typeof StopChannelRequestSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    MapOfStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = v.object({
  FillerSlate: v.optional(
    v.intersect([
      SlateSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
        ),
      ),
    ]),
  ),
  Outputs: v.intersect([
    RequestOutputsSchema,
    v.pipe(v.any(), v.description("The channel's output properties.")),
  ]),
})

export type UpdateChannelRequest = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateLiveSourceRequestSchema = v.object({
  HttpPackageConfigurations: v.intersect([
    HttpPackageConfigurationsSchema,
    v.pipe(
      v.any(),
      v.description('A list of HTTP package configurations for the live source on this account.'),
    ),
  ]),
})

export type UpdateLiveSourceRequest = v.InferOutput<typeof UpdateLiveSourceRequestSchema>

export const UpdateProgramScheduleConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ClipRange: v.intersect([
        ClipRangeSchema,
        v.pipe(v.any(), v.description('Program clip range configuration.')),
      ]),
      Transition: v.intersect([
        UpdateProgramTransitionSchema,
        v.pipe(v.any(), v.description('Program transition configuration.')),
      ]),
    }),
  ),
  v.description('Schedule configuration parameters.'),
)

export type UpdateProgramScheduleConfiguration = v.InferOutput<
  typeof UpdateProgramScheduleConfigurationSchema
>

export const UpdateProgramRequestSchema = v.object({
  AdBreaks: v.optional(
    v.intersect([
      ListOfAdBreakSchema,
      v.pipe(v.any(), v.description('The ad break configuration settings.')),
    ]),
  ),
  ScheduleConfiguration: v.intersect([
    UpdateProgramScheduleConfigurationSchema,
    v.pipe(v.any(), v.description('The schedule configuration settings.')),
  ]),
})

export type UpdateProgramRequest = v.InferOutput<typeof UpdateProgramRequestSchema>

export const UpdateSourceLocationRequestSchema = v.object({
  AccessConfiguration: v.optional(
    v.intersect([
      AccessConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        ),
      ),
    ]),
  ),
  DefaultSegmentDeliveryConfiguration: v.optional(
    v.intersect([
      DefaultSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The optional configuration for the host server that serves segments.'),
      ),
    ]),
  ),
  HttpConfiguration: v.intersect([
    HttpConfigurationSchema,
    v.pipe(v.any(), v.description('The HTTP configuration for the source location.')),
  ]),
  SegmentDeliveryConfigurations: v.optional(
    v.intersect([
      ListOfSegmentDeliveryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the segment delivery configurations associated with this resource.',
        ),
      ),
    ]),
  ),
})

export type UpdateSourceLocationRequest = v.InferOutput<typeof UpdateSourceLocationRequestSchema>

export const UpdateVodSourceRequestSchema = v.object({
  HttpPackageConfigurations: v.intersect([
    HttpPackageConfigurationsSchema,
    v.pipe(
      v.any(),
      v.description('A list of HTTP package configurations for the VOD source on this account.'),
    ),
  ]),
})

export type UpdateVodSourceRequest = v.InferOutput<typeof UpdateVodSourceRequestSchema>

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

export const putConfigureLogsChannelHandler = defineHandler({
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
    ChannelName: v.pipe(v.string(), v.description('The name of the channel.')),
    LogTypes: v.pipe(v.array(LogTypeSchema), v.description('The types of logs to collect.')),
  }),
  response: ConfigureLogsForChannelResponseSchema,
})

export const putConfigureLogsPlaybackConfigurationHandler = defineHandler({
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
    PercentEnabled: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
      ),
    ),
    PlaybackConfigurationName: v.pipe(
      v.string(),
      v.description('The name of the playback configuration.'),
    ),
  }),
  response: ConfigureLogsForPlaybackConfigurationResponseSchema,
})

export const getChannelChannelNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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

export const putChannelChannelNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
    FillerSlate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SourceLocationName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the source location where the slate VOD source is stored.',
                ),
              ),
            ]),
            VodSourceName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Slate VOD source configuration.'),
      ),
    ),
    Outputs: v.pipe(
      v.array(RequestOutputItemSchema),
      v.description('An object that represents an object in the CreateChannel request.'),
    ),
  }),
  response: UpdateChannelResponseSchema,
})

export const postChannelChannelNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
    FillerSlate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SourceLocationName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the source location where the slate VOD source is stored.',
                ),
              ),
            ]),
            VodSourceName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Slate VOD source configuration.'),
      ),
    ),
    Outputs: v.pipe(
      v.array(RequestOutputItemSchema),
      v.description('An object that represents an object in the CreateChannel request.'),
    ),
    PlaybackMode: v.pipe(
      v.picklist(['LOOP', 'LINEAR']),
      v.description(
        '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ),
    Tier: v.optional(
      v.pipe(v.picklist(['BASIC', 'STANDARD']), v.description('The tier of the channel.')),
    ),
  }),
  response: CreateChannelResponseSchema,
})

export const deleteChannelChannelNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
  response: DeleteChannelResponseSchema,
})

export const getChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string(), ProgramName: v.string() }),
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
  response: DescribeProgramResponseSchema,
})

export const putChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string(), ProgramName: v.string() }),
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
    AdBreaks: v.optional(
      v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
    ),
    ScheduleConfiguration: v.pipe(
      v.partial(
        v.object({
          ClipRange: v.intersect([
            ClipRangeSchema,
            v.pipe(v.any(), v.description('Program clip range configuration.')),
          ]),
          Transition: v.intersect([
            UpdateProgramTransitionSchema,
            v.pipe(v.any(), v.description('Program transition configuration.')),
          ]),
        }),
      ),
      v.description('Schedule configuration parameters.'),
    ),
  }),
  response: UpdateProgramResponseSchema,
})

export const postChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string(), ProgramName: v.string() }),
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
    AdBreaks: v.optional(
      v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
    ),
    LiveSourceName: v.optional(
      v.pipe(v.string(), v.description('The name of the LiveSource for this Program.')),
    ),
    ScheduleConfiguration: v.pipe(
      v.partial(
        v.object({
          ClipRange: v.intersect([
            ClipRangeSchema,
            v.pipe(v.any(), v.description('Program clip range configuration.')),
          ]),
          Transition: v.intersect([
            TransitionSchema,
            v.pipe(v.any(), v.description('Program transition configurations.')),
          ]),
        }),
      ),
      v.description(
        'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
      ),
    ),
    SourceLocationName: v.pipe(v.string(), v.description('The name of the source location.')),
    VodSourceName: v.optional(
      v.pipe(v.string(), v.description("The name that's used to refer to a VOD source.")),
    ),
  }),
  response: CreateProgramResponseSchema,
})

export const deleteChannelChannelNameProgramProgramNameHandler = defineHandler({
  param: v.object({ ChannelName: v.string(), ProgramName: v.string() }),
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
  response: DeleteProgramResponseSchema,
})

export const getChannelChannelNamePolicyHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
  response: GetChannelPolicyResponseSchema,
})

export const putChannelChannelNamePolicyHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
    Policy: v.pipe(
      v.string(),
      v.description('Adds an IAM role that determines the permissions of your channel.'),
    ),
  }),
  response: PutChannelPolicyResponseSchema,
})

export const deleteChannelChannelNamePolicyHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
  response: DeleteChannelPolicyResponseSchema,
})

export const getChannelChannelNameScheduleHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
  query: v.partial(
    v.object({
      durationMinutes: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: GetChannelScheduleResponseSchema,
})

export const putChannelChannelNameStartHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
  response: StartChannelResponseSchema,
})

export const putChannelChannelNameStopHandler = defineHandler({
  param: v.object({ ChannelName: v.string() }),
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
  response: StopChannelResponseSchema,
})

export const getSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: v.object({ LiveSourceName: v.string(), SourceLocationName: v.string() }),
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
  response: DescribeLiveSourceResponseSchema,
})

export const putSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: v.object({ LiveSourceName: v.string(), SourceLocationName: v.string() }),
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
    HttpPackageConfigurations: v.pipe(
      v.array(HttpPackageConfigurationSchema),
      v.description("The VOD source's HTTP package configuration settings."),
    ),
  }),
  response: UpdateLiveSourceResponseSchema,
})

export const postSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: v.object({ LiveSourceName: v.string(), SourceLocationName: v.string() }),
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
    HttpPackageConfigurations: v.pipe(
      v.array(HttpPackageConfigurationSchema),
      v.description("The VOD source's HTTP package configuration settings."),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ),
  }),
  response: CreateLiveSourceResponseSchema,
})

export const deleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler = defineHandler({
  param: v.object({ LiveSourceName: v.string(), SourceLocationName: v.string() }),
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
  response: DeleteLiveSourceResponseSchema,
})

export const getSourceLocationSourceLocationNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string() }),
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
  response: DescribeSourceLocationResponseSchema,
})

export const putSourceLocationSourceLocationNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string() }),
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
    AccessConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AccessType: v.intersect([
              AccessTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                ),
              ),
            ]),
            SecretsManagerAccessTokenConfiguration: v.intersect([
              SecretsManagerAccessTokenConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('AWS Secrets Manager access token configuration parameters.'),
              ),
            ]),
          }),
        ),
        v.description('Access configuration parameters.'),
      ),
    ),
    DefaultSegmentDeliveryConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            BaseUrl: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
        ),
      ),
    ),
    HttpConfiguration: v.pipe(
      v.partial(
        v.object({
          BaseUrl: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
              ),
            ),
          ]),
        }),
      ),
      v.description('The HTTP configuration for the source location.'),
    ),
    SegmentDeliveryConfigurations: v.optional(
      v.pipe(
        v.array(SegmentDeliveryConfigurationSchema),
        v.description(
          'A list of the segment delivery configurations associated with this resource.',
        ),
      ),
    ),
  }),
  response: UpdateSourceLocationResponseSchema,
})

export const postSourceLocationSourceLocationNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string() }),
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
    AccessConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AccessType: v.intersect([
              AccessTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                ),
              ),
            ]),
            SecretsManagerAccessTokenConfiguration: v.intersect([
              SecretsManagerAccessTokenConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('AWS Secrets Manager access token configuration parameters.'),
              ),
            ]),
          }),
        ),
        v.description('Access configuration parameters.'),
      ),
    ),
    DefaultSegmentDeliveryConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            BaseUrl: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
        ),
      ),
    ),
    HttpConfiguration: v.pipe(
      v.partial(
        v.object({
          BaseUrl: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
              ),
            ),
          ]),
        }),
      ),
      v.description('The HTTP configuration for the source location.'),
    ),
    SegmentDeliveryConfigurations: v.optional(
      v.pipe(
        v.array(SegmentDeliveryConfigurationSchema),
        v.description(
          'A list of the segment delivery configurations associated with this resource.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ),
  }),
  response: CreateSourceLocationResponseSchema,
})

export const deleteSourceLocationSourceLocationNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string() }),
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
  response: DeleteSourceLocationResponseSchema,
})

export const getSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string(), VodSourceName: v.string() }),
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
  response: DescribeVodSourceResponseSchema,
})

export const putSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string(), VodSourceName: v.string() }),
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
    HttpPackageConfigurations: v.pipe(
      v.array(HttpPackageConfigurationSchema),
      v.description("The VOD source's HTTP package configuration settings."),
    ),
  }),
  response: UpdateVodSourceResponseSchema,
})

export const postSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string(), VodSourceName: v.string() }),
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
    HttpPackageConfigurations: v.pipe(
      v.array(HttpPackageConfigurationSchema),
      v.description("The VOD source's HTTP package configuration settings."),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ),
  }),
  response: CreateVodSourceResponseSchema,
})

export const deleteSourceLocationSourceLocationNameVodSourceVodSourceNameHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string(), VodSourceName: v.string() }),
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
  response: DeleteVodSourceResponseSchema,
})

export const getSourceLocationSourceLocationNameLiveSourcesHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListLiveSourcesResponseSchema,
})

export const getSourceLocationSourceLocationNameVodSourcesHandler = defineHandler({
  param: v.object({ SourceLocationName: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListVodSourcesResponseSchema,
})

export const getPrefetchSchedulePlaybackConfigurationNameNameHandler = defineHandler({
  param: v.object({ Name: v.string(), PlaybackConfigurationName: v.string() }),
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
  response: GetPrefetchScheduleResponseSchema,
})

export const postPrefetchSchedulePlaybackConfigurationNameNameHandler = defineHandler({
  param: v.object({ Name: v.string(), PlaybackConfigurationName: v.string() }),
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
    Consumption: v.pipe(
      v.partial(
        v.object({
          AvailMatchingCriteria: v.intersect([
            ListOfAvailMatchingCriteriaSchema,
            v.pipe(
              v.any(),
              v.description(
                'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
              ),
            ),
          ]),
          EndTime: v.intersect([
            TimestampUnixSchema,
            v.pipe(
              v.any(),
              v.description(
                "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
              ),
            ),
          ]),
          StartTime: v.intersect([
            TimestampUnixSchema,
            v.pipe(
              v.any(),
              v.description(
                "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
      ),
    ),
    Retrieval: v.pipe(
      v.partial(
        v.object({
          DynamicVariables: v.intersect([
            MapOfStringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
              ),
            ),
          ]),
          EndTime: v.intersect([
            TimestampUnixSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
              ),
            ),
          ]),
          StartTime: v.intersect([
            TimestampUnixSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
      ),
    ),
    StreamId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
        ),
      ),
    ),
  }),
  response: CreatePrefetchScheduleResponseSchema,
})

export const deletePrefetchSchedulePlaybackConfigurationNameNameHandler = defineHandler({
  param: v.object({ Name: v.string(), PlaybackConfigurationName: v.string() }),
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
  response: DeletePrefetchScheduleResponseSchema,
})

export const postPrefetchSchedulePlaybackConfigurationNameHandler = defineHandler({
  param: v.object({ PlaybackConfigurationName: v.string() }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
        ),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description(
          "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
        ),
      ),
      StreamId: v.pipe(
        v.string(),
        v.description(
          'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
        ),
      ),
    }),
  ),
  response: ListPrefetchSchedulesResponseSchema,
})

export const getPlaybackConfigurationNameHandler = defineHandler({
  param: v.object({ Name: v.string() }),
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
  response: GetPlaybackConfigurationResponseSchema,
})

export const deletePlaybackConfigurationNameHandler = defineHandler({
  param: v.object({ Name: v.string() }),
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
  response: DeletePlaybackConfigurationResponseSchema,
})

export const putPlaybackConfigurationHandler = defineHandler({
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
    AdDecisionServerUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
        ),
      ),
    ),
    AvailSuppression: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Mode: v.intersect([
              ModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
                ),
              ),
            ]),
            Value: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        ),
      ),
    ),
    Bumper: v.optional(
      v.pipe(
        v.partial(
          v.object({
            EndUrl: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The URL for the end bumper asset.')),
            ]),
            StartUrl: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The URL for the start bumper asset.')),
            ]),
          }),
        ),
        v.description(
          'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        ),
      ),
    ),
    CdnConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AdSegmentUrlPrefix: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
                ),
              ),
            ]),
            ContentSegmentUrlPrefix: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        ),
      ),
    ),
    ConfigurationAliases: v.optional(
      v.pipe(
        v.record(v.string(), MapOfStringSchema),
        v.description('The predefined aliases for dynamic variables.'),
      ),
    ),
    DashConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            MpdLocation: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
                ),
              ),
            ]),
            OriginManifestType: v.intersect([
              OriginManifestTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The configuration for DASH PUT operations.'),
      ),
    ),
    LivePreRollConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AdDecisionServerUrl: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
                ),
              ),
            ]),
            MaxDurationSeconds: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
                ),
              ),
            ]),
          }),
        ),
        v.description('The configuration for pre-roll ad insertion.'),
      ),
    ),
    ManifestProcessingRules: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AdMarkerPassthrough: v.intersect([
              AdMarkerPassthroughSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        ),
      ),
    ),
    Name: v.pipe(v.string(), v.description('The identifier for the playback configuration.')),
    PersonalizationThresholdSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        ),
      ),
    ),
    SlateAdUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        ),
      ),
    ),
    TranscodeProfileName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        ),
      ),
    ),
    VideoContentSourceUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        ),
      ),
    ),
  }),
  response: PutPlaybackConfigurationResponseSchema,
})

export const getAlertsResourceArnHandler = defineHandler({
  query: v.object({
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    nextToken: v.optional(v.string()),
    resourceArn: v.string(),
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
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
  response: ListAlertsResponseSchema,
})

export const getChannelsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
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

export const getPlaybackConfigurationsHandler = defineHandler({
  query: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      NextToken: v.string(),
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
  response: ListPlaybackConfigurationsResponseSchema,
})

export const getSourceLocationsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListSourceLocationsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ ResourceArn: v.string() }),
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
  param: v.object({ ResourceArn: v.string() }),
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
      v.record(v.string(), StringSchema),
      v.description(
        'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    ),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ ResourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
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
