import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const LogTypeSchema = z.literal('AS_RUN').meta({ ref: 'LogType' })

export type LogType = z.infer<typeof LogTypeSchema>

export const LogTypesSchema = z.array(LogTypeSchema).meta({ ref: 'LogTypes' })

export type LogTypes = z.infer<typeof LogTypesSchema>

export const ConfigureLogsForChannelResponseSchema = z
  .object({
    ChannelName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the channel.' }))
      .exactOptional(),
    LogTypes: z
      .intersection(LogTypesSchema, z.any().meta({ description: 'The types of logs collected.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ConfigureLogsForChannelResponse' })

export type ConfigureLogsForChannelResponse = z.infer<typeof ConfigureLogsForChannelResponseSchema>

export const IntegerSchema = z.int().meta({ ref: '__integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ConfigureLogsForPlaybackConfigurationResponseSchema = z
  .object({
    PercentEnabled: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account.',
        }),
    ),
    PlaybackConfigurationName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the playback configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ConfigureLogsForPlaybackConfigurationResponse' })

export type ConfigureLogsForPlaybackConfigurationResponse = z.infer<
  typeof ConfigureLogsForPlaybackConfigurationResponseSchema
>

export const ChannelStateSchema = z.enum(['RUNNING', 'STOPPED']).meta({ ref: 'ChannelState' })

export type ChannelState = z.infer<typeof ChannelStateSchema>

export const TimestampUnixSchema = z.iso.datetime({ offset: true }).meta({ ref: '__timestampUnix' })

export type TimestampUnix = z.infer<typeof TimestampUnixSchema>

export const SlateSourceSchema = z
  .object({
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the source location where the slate VOD source is stored.',
          }),
      )
      .exactOptional(),
    VodSourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Slate VOD source configuration.' })
  .meta({ ref: 'SlateSource' })

export type SlateSource = z.infer<typeof SlateSourceSchema>

export const DashPlaylistSettingsSchema = z
  .object({
    ManifestWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
          }),
      )
      .exactOptional(),
    MinBufferTimeSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Minimum amount of content (measured in seconds) that a player must keep available in the buffer. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
          }),
      )
      .exactOptional(),
    MinUpdatePeriodSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Minimum amount of time (in seconds) that the player should wait before requesting updates to the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
          }),
      )
      .exactOptional(),
    SuggestedPresentationDelaySeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time (in seconds) that the player should be from the live point at the end of the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dash manifest configuration parameters.' })
  .meta({ ref: 'DashPlaylistSettings' })

export type DashPlaylistSettings = z.infer<typeof DashPlaylistSettingsSchema>

export const HlsPlaylistSettingsSchema = z
  .object({
    ManifestWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'HLS playlist configuration parameters.' })
  .meta({ ref: 'HlsPlaylistSettings' })

export type HlsPlaylistSettings = z.infer<typeof HlsPlaylistSettingsSchema>

export const ResponseOutputItemSchema = z
  .object({
    DashPlaylistSettings: z
      .intersection(
        DashPlaylistSettingsSchema,
        z.any().meta({ description: 'DASH manifest configuration settings.' }),
      )
      .exactOptional(),
    HlsPlaylistSettings: z
      .intersection(
        HlsPlaylistSettingsSchema,
        z.any().meta({ description: 'HLS manifest configuration settings.' }),
      )
      .exactOptional(),
    ManifestName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The name of the manifest for the channel that will appear in the channel output's playback URL.",
        }),
    ),
    PlaybackUrl: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The URL used for playback by content players.' }),
    ),
    SourceGroup: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A string used to associate a package configuration source group with a channel output.',
        }),
    ),
  })
  .meta({ description: 'The output item response.' })
  .meta({ ref: 'ResponseOutputItem' })

export type ResponseOutputItem = z.infer<typeof ResponseOutputItemSchema>

export const ResponseOutputsSchema = z
  .array(ResponseOutputItemSchema)
  .meta({ ref: 'ResponseOutputs' })

export type ResponseOutputs = z.infer<typeof ResponseOutputsSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema).meta({ ref: '__mapOf__string' })

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const CreateChannelResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) to assign to the channel.' }),
      )
      .exactOptional(),
    ChannelName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the channel.' }),
      )
      .exactOptional(),
    ChannelState: z
      .intersection(
        ChannelStateSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the channel is in a running state or not.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the channel was created.' }),
      )
      .exactOptional(),
    FillerSlate: z
      .intersection(
        SlateSourceSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the slate used to fill gaps between programs in the schedule.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the channel was last modified.' }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        ResponseOutputsSchema,
        z.any().meta({ description: 'The output properties to assign to the channel.' }),
      )
      .exactOptional(),
    PlaybackMode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The playback mode to assign to the channel.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(StringSchema, z.any().meta({ description: 'The tier of the channel.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateChannelResponse' })

export type CreateChannelResponse = z.infer<typeof CreateChannelResponseSchema>

export const RequestOutputItemSchema = z
  .object({
    DashPlaylistSettings: z
      .intersection(
        DashPlaylistSettingsSchema,
        z.any().meta({ description: 'DASH manifest configuration parameters.' }),
      )
      .exactOptional(),
    HlsPlaylistSettings: z
      .intersection(
        HlsPlaylistSettingsSchema,
        z.any().meta({ description: 'HLS playlist configuration parameters.' }),
      )
      .exactOptional(),
    ManifestName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the manifest for the channel. The name appears in the <code>PlaybackUrl</code>.',
        }),
    ),
    SourceGroup: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A string used to match which <code>HttpPackageConfiguration</code> is used for each <code>VodSource</code>.',
        }),
    ),
  })
  .meta({ description: 'The output configuration for this channel.' })
  .meta({ ref: 'RequestOutputItem' })

export type RequestOutputItem = z.infer<typeof RequestOutputItemSchema>

export const TypeSchema = z.enum(['DASH', 'HLS']).meta({ ref: 'Type' })

export type Type = z.infer<typeof TypeSchema>

export const HttpPackageConfigurationSchema = z
  .object({
    Path: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The relative path to the URL for this VOD source. This is combined with <code>SourceLocation::HttpConfiguration::BaseUrl</code> to form a valid URL.',
        }),
    ),
    SourceGroup: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the source group. This has to match one of the <code>Channel::Outputs::SourceGroup</code>.',
        }),
    ),
    Type: z.intersection(
      TypeSchema,
      z
        .any()
        .meta({
          description:
            'The streaming protocol for this package configuration. Supported values are <code>HLS</code> and <code>DASH</code>.',
        }),
    ),
  })
  .meta({ description: 'The HTTP package configuration properties for the requested VOD source.' })
  .meta({ ref: 'HttpPackageConfiguration' })

export type HttpPackageConfiguration = z.infer<typeof HttpPackageConfigurationSchema>

export const HttpPackageConfigurationsSchema = z
  .array(HttpPackageConfigurationSchema)
  .meta({ description: "The VOD source's HTTP package configuration settings." })
  .meta({ ref: 'HttpPackageConfigurations' })

export type HttpPackageConfigurations = z.infer<typeof HttpPackageConfigurationsSchema>

export const CreateLiveSourceResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN to assign to the live source.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the live source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z
      .intersection(
        HttpPackageConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'A list of HTTP package configuration parameters for this live source.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the live source was last modified.' }),
      )
      .exactOptional(),
    LiveSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the live source.' }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name to assign to the source location of the live source.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLiveSourceResponse' })

export type CreateLiveSourceResponse = z.infer<typeof CreateLiveSourceResponseSchema>

export const OperatorSchema = z.literal('EQUALS').meta({ ref: 'Operator' })

export type Operator = z.infer<typeof OperatorSchema>

export const AvailMatchingCriteriaSchema = z
  .object({
    DynamicVariable: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dynamic variable(s) that MediaTailor should use as avail matching criteria. MediaTailor only places the prefetched ads into the avail if the avail matches the criteria defined by the dynamic variable. For information about dynamic variables, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">Using dynamic ad variables</a> in the <i>MediaTailor User Guide</i>.</p> <p>You can include up to 100 dynamic variables.</p>',
        }),
    ),
    Operator: z.intersection(
      OperatorSchema,
      z
        .any()
        .meta({
          description:
            'For the <code>DynamicVariable</code> specified in <code>AvailMatchingCriteria</code>, the Operator that is used for the comparison.',
        }),
    ),
  })
  .meta({
    description:
      "<p>MediaTailor only places (consumes) prefetched ads if the ad break meets the criteria defined by the dynamic variables. This gives you granular control over which ad break to place the prefetched ads into.</p> <p>As an example, let's say that you set <code>DynamicVariable</code> to <code>scte.event_id</code> and <code>Operator</code> to <code>EQUALS</code>, and your playback configuration has an ADS URL of <code>https://my.ads.server.com/path?&amp;podId=[scte.avail_num]&amp;event=[scte.event_id]&amp;duration=[session.avail_duration_secs]</code>. And the prefetch request to the ADS contains these values <code>https://my.ads.server.com/path?&amp;podId=3&amp;event=my-awesome-event&amp;duration=30</code>. MediaTailor will only insert the prefetched ads into the ad break if has a SCTE marker with an event id of <code>my-awesome-event</code>, since it must match the event id that MediaTailor uses to query the ADS.</p> <p>You can specify up to five <code>AvailMatchingCriteria</code>. If you specify multiple <code>AvailMatchingCriteria</code>, MediaTailor combines them to match using a logical <code>AND</code>. You can model logical <code>OR</code> combinations by creating multiple prefetch schedules.</p>",
  })
  .meta({ ref: 'AvailMatchingCriteria' })

export type AvailMatchingCriteria = z.infer<typeof AvailMatchingCriteriaSchema>

export const ListOfAvailMatchingCriteriaSchema = z
  .array(AvailMatchingCriteriaSchema)
  .meta({ ref: '__listOfAvailMatchingCriteria' })

export type ListOfAvailMatchingCriteria = z.infer<typeof ListOfAvailMatchingCriteriaSchema>

export const PrefetchConsumptionSchema = z
  .object({
    AvailMatchingCriteria: z
      .intersection(
        ListOfAvailMatchingCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
          }),
      )
      .exactOptional(),
    EndTime: z.intersection(
      TimestampUnixSchema,
      z
        .any()
        .meta({
          description:
            "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
        }),
    ),
    StartTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description:
              "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
  })
  .meta({ ref: 'PrefetchConsumption' })

export type PrefetchConsumption = z.infer<typeof PrefetchConsumptionSchema>

export const PrefetchRetrievalSchema = z
  .object({
    DynamicVariables: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
          }),
      )
      .exactOptional(),
    EndTime: z.intersection(
      TimestampUnixSchema,
      z
        .any()
        .meta({
          description:
            'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
        }),
    ),
    StartTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description:
              'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
  })
  .meta({ ref: 'PrefetchRetrieval' })

export type PrefetchRetrieval = z.infer<typeof PrefetchRetrievalSchema>

export const CreatePrefetchScheduleResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN to assign to the prefetch schedule.' }),
      )
      .exactOptional(),
    Consumption: z
      .intersection(
        PrefetchConsumptionSchema,
        z
          .any()
          .meta({
            description:
              "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the prefetch schedule.' }),
      )
      .exactOptional(),
    PlaybackConfigurationName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the playback configuration.' }),
      )
      .exactOptional(),
    Retrieval: z
      .intersection(
        PrefetchRetrievalSchema,
        z
          .any()
          .meta({
            description:
              'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
          }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePrefetchScheduleResponse' })

export type CreatePrefetchScheduleResponse = z.infer<typeof CreatePrefetchScheduleResponseSchema>

export const MessageTypeSchema = z
  .enum(['SPLICE_INSERT', 'TIME_SIGNAL'])
  .meta({ ref: 'MessageType' })

export type MessageType = z.infer<typeof MessageTypeSchema>

export const LongSchema = z.int().meta({ ref: '__long' })

export type Long = z.infer<typeof LongSchema>

export const SpliceInsertMessageSchema = z
  .object({
    AvailNum: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'This is written to <code>splice_insert.avail_num</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
          }),
      )
      .exactOptional(),
    AvailsExpected: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'This is written to <code>splice_insert.avails_expected</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
          }),
      )
      .exactOptional(),
    SpliceEventId: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'This is written to <code>splice_insert.splice_event_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>1</code>.',
          }),
      )
      .exactOptional(),
    UniqueProgramId: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'This is written to <code>splice_insert.unique_program_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Splice insert message configuration.' })
  .meta({ ref: 'SpliceInsertMessage' })

export type SpliceInsertMessage = z.infer<typeof SpliceInsertMessageSchema>

export const Integer2Schema = z.int().meta({ ref: 'Integer' })

export type Integer2 = z.infer<typeof Integer2Schema>

export const String2Schema = z.string().meta({ ref: 'String' })

export type String2 = z.infer<typeof String2Schema>

export const SegmentationDescriptorSchema = z
  .object({
    SegmentNum: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({
            description:
              'The segment number to assign to the <code>segmentation_descriptor.segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
          }),
      )
      .exactOptional(),
    SegmentationEventId: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({
            description:
              'The Event Identifier to assign to the <code>segmentation_descriptor.segmentation_event_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The default value is 1.',
          }),
      )
      .exactOptional(),
    SegmentationTypeId: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({
            description:
              'The Type Identifier to assign to the <code>segmentation_descriptor.segmentation_type_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 48.',
          }),
      )
      .exactOptional(),
    SegmentationUpid: z
      .intersection(
        String2Schema,
        z
          .any()
          .meta({
            description:
              'The Upid to assign to the <code>segmentation_descriptor.segmentation_upid</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The value must be a hexadecimal string containing only the characters 0 though 9 and A through F. The default value is "" (an empty string).',
          }),
      )
      .exactOptional(),
    SegmentationUpidType: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({
            description:
              'The Upid Type to assign to the <code>segmentation_descriptor.segmentation_upid_type</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 14.',
          }),
      )
      .exactOptional(),
    SegmentsExpected: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({
            description:
              'The number of segments expected, which is assigned to the <code>segmentation_descriptor.segments_expectedS</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
          }),
      )
      .exactOptional(),
    SubSegmentNum: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({
            description:
              'The sub-segment number to assign to the <code>segmentation_descriptor.sub_segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The defualt value is null.',
          }),
      )
      .exactOptional(),
    SubSegmentsExpected: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({
            description:
              'The number of sub-segments expected, which is assigned to the <code>segmentation_descriptor.sub_segments_expected</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The <code>segmentation_descriptor</code> message can contain advanced metadata fields, like content identifiers, to convey a wide range of information about the ad break. MediaTailor writes the ad metadata in the egress manifest as part of the <code>EXT-X-DATERANGE</code> or <code>EventStream</code> ad marker's SCTE-35 data.</p> <p> <code>segmentation_descriptor</code> messages must be sent with the <code>time_signal</code> message type.</p> <p>See the <code>segmentation_descriptor()</code> table of the 2022 SCTE-35 specification for more information.</p>",
  })
  .meta({ ref: 'SegmentationDescriptor' })

export type SegmentationDescriptor = z.infer<typeof SegmentationDescriptorSchema>

export const SegmentationDescriptorListSchema = z
  .array(SegmentationDescriptorSchema)
  .meta({ ref: 'SegmentationDescriptorList' })

export type SegmentationDescriptorList = z.infer<typeof SegmentationDescriptorListSchema>

export const TimeSignalMessageSchema = z
  .object({
    SegmentationDescriptors: z
      .intersection(
        SegmentationDescriptorListSchema,
        z
          .any()
          .meta({
            description:
              'The configurations for the SCTE-35 <code>segmentation_descriptor</code> message(s) sent with the <code>time_signal</code> message.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The SCTE-35 <code>time_signal</code> message can be sent with one or more <code>segmentation_descriptor</code> messages. A <code>time_signal</code> message can be sent only if a single <code>segmentation_descriptor</code> message is sent.</p> <p>The <code>time_signal</code> message contains only the <code>splice_time</code> field which is constructed using a given presentation timestamp. When sending a <code>time_signal</code> message, the <code>splice_command_type</code> field in the <code>splice_info_section</code> message is set to 6 (0x06).</p> <p>See the <code>time_signal()</code> table of the 2022 SCTE-35 specification for more information.</p>',
  })
  .meta({ ref: 'TimeSignalMessage' })

export type TimeSignalMessage = z.infer<typeof TimeSignalMessageSchema>

export const AdBreakSchema = z
  .object({
    MessageType: z
      .intersection(
        MessageTypeSchema,
        z
          .any()
          .meta({
            description:
              'The SCTE-35 ad insertion type. Accepted value: <code>SPLICE_INSERT</code>, <code>TIME_SIGNAL</code>.',
          }),
      )
      .exactOptional(),
    OffsetMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'How long (in milliseconds) after the beginning of the program that an ad starts. This value must fall within 100ms of a segment boundary, otherwise the ad break will be skipped.',
          }),
      )
      .exactOptional(),
    Slate: z
      .intersection(
        SlateSourceSchema,
        z.any().meta({ description: 'Ad break slate configuration.' }),
      )
      .exactOptional(),
    SpliceInsertMessage: z
      .intersection(
        SpliceInsertMessageSchema,
        z
          .any()
          .meta({
            description:
              'This defines the SCTE-35 <code>splice_insert()</code> message inserted around the ad. For information about using <code>splice_insert()</code>, see the SCTE-35 specficiaiton, section 9.7.3.1.',
          }),
      )
      .exactOptional(),
    TimeSignalMessage: z
      .intersection(
        TimeSignalMessageSchema,
        z
          .any()
          .meta({
            description:
              "<p>Defines the SCTE-35 <code>time_signal</code> message inserted around the ad.</p> <p>Programs on a channel's schedule can be configured with one or more ad breaks. You can attach a <code>splice_insert</code> SCTE-35 message to the ad break. This message provides basic metadata about the ad break.</p> <p>See section 9.7.4 of the 2022 SCTE-35 specification for more information.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Ad break configuration parameters.' })
  .meta({ ref: 'AdBreak' })

export type AdBreak = z.infer<typeof AdBreakSchema>

export const ListOfAdBreakSchema = z.array(AdBreakSchema).meta({ ref: '__listOfAdBreak' })

export type ListOfAdBreak = z.infer<typeof ListOfAdBreakSchema>

export const ClipRangeSchema = z
  .object({
    EndOffsetMillis: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The end offset of the clip range, in milliseconds, starting from the beginning of the VOD source associated with the program.',
        }),
    ),
  })
  .meta({ description: 'Clip range configuration for the VOD source associated with the program.' })
  .meta({ ref: 'ClipRange' })

export type ClipRange = z.infer<typeof ClipRangeSchema>

export const CreateProgramResponseSchema = z
  .object({
    AdBreaks: z
      .intersection(
        ListOfAdBreakSchema,
        z.any().meta({ description: 'The ad break configuration settings.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN to assign to the program.' }),
      )
      .exactOptional(),
    ChannelName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the channel for this program.' }),
      )
      .exactOptional(),
    ClipRange: z
      .intersection(
        ClipRangeSchema,
        z.any().meta({ description: 'The clip range configuration settings.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the program was created.' }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The duration of the live program in milliseconds.' }),
      )
      .exactOptional(),
    LiveSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the LiveSource for this Program.' }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to this program.' }),
      )
      .exactOptional(),
    ScheduledStartTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The scheduled start time for this Program.' }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name to assign to the source location for this program.' }),
      )
      .exactOptional(),
    VodSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The name that's used to refer to a VOD source." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProgramResponse' })

export type CreateProgramResponse = z.infer<typeof CreateProgramResponseSchema>

export const RelativePositionSchema = z
  .enum(['BEFORE_PROGRAM', 'AFTER_PROGRAM'])
  .meta({ ref: 'RelativePosition' })

export type RelativePosition = z.infer<typeof RelativePositionSchema>

export const TransitionSchema = z
  .object({
    DurationMillis: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The duration of the live program in seconds.' }),
      )
      .exactOptional(),
    RelativePosition: z.intersection(
      RelativePositionSchema,
      z
        .any()
        .meta({
          description:
            'The position where this program will be inserted relative to the <code>RelativePosition</code>.',
        }),
    ),
    RelativeProgram: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the program that this program will be inserted next to, as defined by <code>RelativePosition</code>.',
          }),
      )
      .exactOptional(),
    ScheduledStartTimeMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the program is scheduled to start, in epoch milliseconds.',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines when the program plays in the schedule. You can set the value to <code>ABSOLUTE</code> or <code>RELATIVE</code>.</p> <p> <code>ABSOLUTE</code> - The program plays at a specific wall clock time. This setting can only be used for channels using the <code>LINEAR</code> <code>PlaybackMode</code>.</p> <p>Note the following considerations when using <code>ABSOLUTE</code> transitions:</p> <p>If the preceding program in the schedule has a duration that extends past the wall clock time, MediaTailor truncates the preceding program on a common segment boundary.</p> <p>If there are gaps in playback, MediaTailor plays the <code>FillerSlate</code> you configured for your linear channel.</p> <p> <code>RELATIVE</code> - The program is inserted into the schedule either before or after a program that you specify via <code>RelativePosition</code>.</p>',
        }),
    ),
  })
  .meta({ description: 'Program transition configuration.' })
  .meta({ ref: 'Transition' })

export type Transition = z.infer<typeof TransitionSchema>

export const AccessTypeSchema = z
  .enum(['S3_SIGV4', 'SECRETS_MANAGER_ACCESS_TOKEN'])
  .meta({ ref: 'AccessType' })

export type AccessType = z.infer<typeof AccessTypeSchema>

export const SecretsManagerAccessTokenConfigurationSchema = z
  .object({
    HeaderName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the HTTP header used to supply the access token in requests to the source location.',
          }),
      )
      .exactOptional(),
    SecretArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that contains the access token.',
          }),
      )
      .exactOptional(),
    SecretStringKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Secrets Manager <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html#SecretsManager-CreateSecret-request-SecretString.html">SecretString</a> key associated with the access token. MediaTailor uses the key to look up SecretString key and value pair containing the access token.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'AWS Secrets Manager access token configuration parameters. For information about Secrets Manager access token authentication, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-access-configuration-access-token.html">Working with AWS Secrets Manager access token authentication</a>.',
  })
  .meta({ ref: 'SecretsManagerAccessTokenConfiguration' })

export type SecretsManagerAccessTokenConfiguration = z.infer<
  typeof SecretsManagerAccessTokenConfigurationSchema
>

export const AccessConfigurationSchema = z
  .object({
    AccessType: z
      .intersection(
        AccessTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
          }),
      )
      .exactOptional(),
    SecretsManagerAccessTokenConfiguration: z
      .intersection(
        SecretsManagerAccessTokenConfigurationSchema,
        z.any().meta({ description: 'AWS Secrets Manager access token configuration parameters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Access configuration parameters.' })
  .meta({ ref: 'AccessConfiguration' })

export type AccessConfiguration = z.infer<typeof AccessConfigurationSchema>

export const DefaultSegmentDeliveryConfigurationSchema = z
  .object({
    BaseUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
  })
  .meta({ ref: 'DefaultSegmentDeliveryConfiguration' })

export type DefaultSegmentDeliveryConfiguration = z.infer<
  typeof DefaultSegmentDeliveryConfigurationSchema
>

export const HttpConfigurationSchema = z
  .object({
    BaseUrl: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
        }),
    ),
  })
  .meta({ description: 'The HTTP configuration for the source location.' })
  .meta({ ref: 'HttpConfiguration' })

export type HttpConfiguration = z.infer<typeof HttpConfigurationSchema>

export const SegmentDeliveryConfigurationSchema = z
  .object({
    BaseUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The base URL of the host or path of the segment delivery server that you're using to serve segments. This is typically a content delivery network (CDN). The URL can be absolute or relative. To use an absolute URL include the protocol, such as <code>https://example.com/some/path</code>. To use a relative URL specify the relative path, such as <code>/some/path*</code>.",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier used to distinguish between multiple segment delivery configurations in a source location.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The segment delivery configuration settings.' })
  .meta({ ref: 'SegmentDeliveryConfiguration' })

export type SegmentDeliveryConfiguration = z.infer<typeof SegmentDeliveryConfigurationSchema>

export const ListOfSegmentDeliveryConfigurationSchema = z
  .array(SegmentDeliveryConfigurationSchema)
  .meta({ ref: '__listOfSegmentDeliveryConfiguration' })

export type ListOfSegmentDeliveryConfiguration = z.infer<
  typeof ListOfSegmentDeliveryConfigurationSchema
>

export const CreateSourceLocationResponseSchema = z
  .object({
    AccessConfiguration: z
      .intersection(
        AccessConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN to assign to the source location.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the source location was created.' }),
      )
      .exactOptional(),
    DefaultSegmentDeliveryConfiguration: z
      .intersection(
        DefaultSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({ description: 'The optional configuration for the server that serves segments.' }),
      )
      .exactOptional(),
    HttpConfiguration: z
      .intersection(
        HttpConfigurationSchema,
        z.any().meta({ description: "The source's HTTP package configurations." }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the source location was last modified.' }),
      )
      .exactOptional(),
    SegmentDeliveryConfigurations: z
      .intersection(
        ListOfSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
          }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the source location.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSourceLocationResponse' })

export type CreateSourceLocationResponse = z.infer<typeof CreateSourceLocationResponseSchema>

export const CreateVodSourceResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN to assign to this VOD source.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the VOD source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z
      .intersection(
        HttpPackageConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'A list of HTTP package configuration parameters for this VOD source.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the VOD source was last modified.' }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name to assign to the source location for this VOD source.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    VodSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the VOD source.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateVodSourceResponse' })

export type CreateVodSourceResponse = z.infer<typeof CreateVodSourceResponseSchema>

export const DeleteChannelResponseSchema = z.object({}).meta({ ref: 'DeleteChannelResponse' })

export type DeleteChannelResponse = z.infer<typeof DeleteChannelResponseSchema>

export const DeleteChannelPolicyResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteChannelPolicyResponse' })

export type DeleteChannelPolicyResponse = z.infer<typeof DeleteChannelPolicyResponseSchema>

export const DeleteLiveSourceResponseSchema = z.object({}).meta({ ref: 'DeleteLiveSourceResponse' })

export type DeleteLiveSourceResponse = z.infer<typeof DeleteLiveSourceResponseSchema>

export const DeletePlaybackConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeletePlaybackConfigurationResponse' })

export type DeletePlaybackConfigurationResponse = z.infer<
  typeof DeletePlaybackConfigurationResponseSchema
>

export const DeletePrefetchScheduleResponseSchema = z
  .object({})
  .meta({ ref: 'DeletePrefetchScheduleResponse' })

export type DeletePrefetchScheduleResponse = z.infer<typeof DeletePrefetchScheduleResponseSchema>

export const DeleteProgramResponseSchema = z.object({}).meta({ ref: 'DeleteProgramResponse' })

export type DeleteProgramResponse = z.infer<typeof DeleteProgramResponseSchema>

export const DeleteSourceLocationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteSourceLocationResponse' })

export type DeleteSourceLocationResponse = z.infer<typeof DeleteSourceLocationResponseSchema>

export const DeleteVodSourceResponseSchema = z.object({}).meta({ ref: 'DeleteVodSourceResponse' })

export type DeleteVodSourceResponse = z.infer<typeof DeleteVodSourceResponseSchema>

export const LogConfigurationForChannelSchema = z
  .object({
    LogTypes: z
      .intersection(LogTypesSchema, z.any().meta({ description: 'The log types.' }))
      .exactOptional(),
  })
  .meta({ description: 'The log configuration for the channel.' })
  .meta({ ref: 'LogConfigurationForChannel' })

export type LogConfigurationForChannel = z.infer<typeof LogConfigurationForChannelSchema>

export const DescribeChannelResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the channel.' }))
      .exactOptional(),
    ChannelName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the channel.' }))
      .exactOptional(),
    ChannelState: z
      .intersection(
        ChannelStateSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the channel is in a running state or not.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the channel was created.' }),
      )
      .exactOptional(),
    FillerSlate: z
      .intersection(
        SlateSourceSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the slate used to fill gaps between programs in the schedule.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the channel was last modified.' }),
      )
      .exactOptional(),
    LogConfiguration: z.intersection(
      LogConfigurationForChannelSchema,
      z.any().meta({ description: 'The log configuration for the channel.' }),
    ),
    Outputs: z
      .intersection(
        ResponseOutputsSchema,
        z.any().meta({ description: "The channel's output properties." }),
      )
      .exactOptional(),
    PlaybackMode: z
      .intersection(StringSchema, z.any().meta({ description: "The channel's playback mode." }))
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(StringSchema, z.any().meta({ description: "The channel's tier." }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeChannelResponse' })

export type DescribeChannelResponse = z.infer<typeof DescribeChannelResponseSchema>

export const DescribeLiveSourceResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the live source.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp that indicates when the live source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z
      .intersection(
        HttpPackageConfigurationsSchema,
        z.any().meta({ description: 'The HTTP package configurations.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp that indicates when the live source was modified.' }),
      )
      .exactOptional(),
    LiveSourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the live source.' }))
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the source location associated with the live source.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLiveSourceResponse' })

export type DescribeLiveSourceResponse = z.infer<typeof DescribeLiveSourceResponseSchema>

export const Long2Schema = z.int().meta({ ref: 'Long' })

export type Long2 = z.infer<typeof Long2Schema>

export const DescribeProgramResponseSchema = z
  .object({
    AdBreaks: z
      .intersection(
        ListOfAdBreakSchema,
        z.any().meta({ description: 'The ad break configuration settings.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the program.' }))
      .exactOptional(),
    ChannelName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the channel that the program belongs to.' }),
      )
      .exactOptional(),
    ClipRange: z
      .intersection(
        ClipRangeSchema,
        z.any().meta({ description: 'The clip range configuration settings.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the program was created.' }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        Long2Schema,
        z.any().meta({ description: 'The duration of the live program in milliseconds.' }),
      )
      .exactOptional(),
    LiveSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the LiveSource for this Program.' }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the program.' }))
      .exactOptional(),
    ScheduledStartTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the program is scheduled to start in ISO 8601 format and Coordinated Universal Time (UTC). For example, the value 2021-03-27T17:48:16.751Z represents March 27, 2021 at 17:48:16.751 UTC.',
          }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(StringSchema, z.any().meta({ description: 'The source location name.' }))
      .exactOptional(),
    VodSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The name that's used to refer to a VOD source." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProgramResponse' })

export type DescribeProgramResponse = z.infer<typeof DescribeProgramResponseSchema>

export const DescribeSourceLocationResponseSchema = z
  .object({
    AccessConfiguration: z
      .intersection(
        AccessConfigurationSchema,
        z.any().meta({ description: 'The access configuration for the source location.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the source location.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the source location was created.',
          }),
      )
      .exactOptional(),
    DefaultSegmentDeliveryConfiguration: z
      .intersection(
        DefaultSegmentDeliveryConfigurationSchema,
        z.any().meta({ description: 'The default segment delivery configuration settings.' }),
      )
      .exactOptional(),
    HttpConfiguration: z
      .intersection(
        HttpConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The HTTP package configuration settings for the source location.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the source location was last modified.',
          }),
      )
      .exactOptional(),
    SegmentDeliveryConfigurations: z
      .intersection(
        ListOfSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A list of the segment delivery configurations associated with this resource.',
          }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the source location.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeSourceLocationResponse' })

export type DescribeSourceLocationResponse = z.infer<typeof DescribeSourceLocationResponseSchema>

export const DescribeVodSourceResponseSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the VOD source.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp that indicates when the VOD source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z
      .intersection(
        HttpPackageConfigurationsSchema,
        z.any().meta({ description: 'The HTTP package configurations.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The last modified time of the VOD source.' }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the source location associated with the VOD source.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    VodSourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the VOD source.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeVodSourceResponse' })

export type DescribeVodSourceResponse = z.infer<typeof DescribeVodSourceResponseSchema>

export const GetChannelPolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM policy for the channel. IAM policies are used to control access to your channel.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetChannelPolicyResponse' })

export type GetChannelPolicyResponse = z.infer<typeof GetChannelPolicyResponseSchema>

export const ScheduleAdBreakSchema = z
  .object({
    ApproximateDurationSeconds: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The approximate duration of the ad break, in seconds.' }),
      )
      .exactOptional(),
    ApproximateStartTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The approximate time that the ad will start playing.' }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the source location containing the VOD source used for the ad break.',
          }),
      )
      .exactOptional(),
    VodSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the VOD source used for the ad break.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "The schedule's ad break properties." })
  .meta({ ref: 'ScheduleAdBreak' })

export type ScheduleAdBreak = z.infer<typeof ScheduleAdBreakSchema>

export const ListOfScheduleAdBreakSchema = z
  .array(ScheduleAdBreakSchema)
  .meta({ ref: '__listOfScheduleAdBreak' })

export type ListOfScheduleAdBreak = z.infer<typeof ListOfScheduleAdBreakSchema>

export const ScheduleEntryTypeSchema = z
  .enum(['PROGRAM', 'FILLER_SLATE'])
  .meta({ ref: 'ScheduleEntryType' })

export type ScheduleEntryType = z.infer<typeof ScheduleEntryTypeSchema>

export const ScheduleEntrySchema = z
  .object({
    ApproximateDurationSeconds: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The approximate duration of this program, in seconds.' }),
      )
      .exactOptional(),
    ApproximateStartTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The approximate time that the program will start playing.' }),
      )
      .exactOptional(),
    Arn: z.intersection(StringSchema, z.any().meta({ description: 'The ARN of the program.' })),
    ChannelName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the channel that uses this schedule.' }),
    ),
    LiveSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the live source used for the program.' }),
      )
      .exactOptional(),
    ProgramName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the program.' }),
    ),
    ScheduleAdBreaks: z
      .intersection(
        ListOfScheduleAdBreakSchema,
        z.any().meta({ description: "The schedule's ad break properties." }),
      )
      .exactOptional(),
    ScheduleEntryType: z
      .intersection(
        ScheduleEntryTypeSchema,
        z.any().meta({ description: 'The type of schedule entry.' }),
      )
      .exactOptional(),
    SourceLocationName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the source location.' }),
    ),
    VodSourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the VOD source.' }))
      .exactOptional(),
  })
  .meta({ description: 'The properties for a schedule.' })
  .meta({ ref: 'ScheduleEntry' })

export type ScheduleEntry = z.infer<typeof ScheduleEntrySchema>

export const ListOfScheduleEntrySchema = z
  .array(ScheduleEntrySchema)
  .meta({ ref: '__listOfScheduleEntry' })

export type ListOfScheduleEntry = z.infer<typeof ListOfScheduleEntrySchema>

export const GetChannelScheduleResponseSchema = z
  .object({
    Items: z
      .intersection(
        ListOfScheduleEntrySchema,
        z.any().meta({ description: 'A list of schedule entries for the channel.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetChannelScheduleResponse' })

export type GetChannelScheduleResponse = z.infer<typeof GetChannelScheduleResponseSchema>

export const ModeSchema = z.enum(['OFF', 'BEHIND_LIVE_EDGE']).meta({ ref: 'Mode' })

export type Mode = z.infer<typeof ModeSchema>

export const AvailSuppressionSchema = z
  .object({
    Mode: z
      .intersection(
        ModeSchema,
        z
          .any()
          .meta({
            description:
              "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
  })
  .meta({ ref: 'AvailSuppression' })

export type AvailSuppression = z.infer<typeof AvailSuppressionSchema>

export const BumperSchema = z
  .object({
    EndUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL for the end bumper asset.' }),
      )
      .exactOptional(),
    StartUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL for the start bumper asset.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
  })
  .meta({ ref: 'Bumper' })

export type Bumper = z.infer<typeof BumperSchema>

export const CdnConfigurationSchema = z
  .object({
    AdSegmentUrlPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
          }),
      )
      .exactOptional(),
    ContentSegmentUrlPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
  })
  .meta({ ref: 'CdnConfiguration' })

export type CdnConfiguration = z.infer<typeof CdnConfigurationSchema>

export const ConfigurationAliasesResponseSchema = z
  .record(z.string(), MapOfStringSchema)
  .meta({ description: 'The predefined aliases for dynamic variables.' })
  .meta({ ref: 'ConfigurationAliasesResponse' })

export type ConfigurationAliasesResponse = z.infer<typeof ConfigurationAliasesResponseSchema>

export const OriginManifestTypeSchema = z
  .enum(['SINGLE_PERIOD', 'MULTI_PERIOD'])
  .meta({ ref: 'OriginManifestType' })

export type OriginManifestType = z.infer<typeof OriginManifestTypeSchema>

export const DashConfigurationSchema = z
  .object({
    ManifestEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL generated by MediaTailor to initiate a playback session. The session uses server-side reporting. This setting is ignored in PUT operations.',
          }),
      )
      .exactOptional(),
    MpdLocation: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
          }),
      )
      .exactOptional(),
    OriginManifestType: z
      .intersection(
        OriginManifestTypeSchema,
        z
          .any()
          .meta({
            description:
              'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for DASH content.' })
  .meta({ ref: 'DashConfiguration' })

export type DashConfiguration = z.infer<typeof DashConfigurationSchema>

export const HlsConfigurationSchema = z
  .object({
    ManifestEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL that is used to initiate a playback session for devices that support Apple HLS. The session uses server-side reporting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for HLS content.' })
  .meta({ ref: 'HlsConfiguration' })

export type HlsConfiguration = z.infer<typeof HlsConfigurationSchema>

export const LivePreRollConfigurationSchema = z
  .object({
    AdDecisionServerUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
          }),
      )
      .exactOptional(),
    MaxDurationSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for pre-roll ad insertion.' })
  .meta({ ref: 'LivePreRollConfiguration' })

export type LivePreRollConfiguration = z.infer<typeof LivePreRollConfigurationSchema>

export const LogConfigurationSchema = z
  .object({
    PercentEnabled: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and <code>percentEnabled</code> is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
        }),
    ),
  })
  .meta({ description: 'Returns Amazon CloudWatch log settings for a playback configuration.' })
  .meta({ ref: 'LogConfiguration' })

export type LogConfiguration = z.infer<typeof LogConfigurationSchema>

export const BooleanSchema = z.boolean().meta({ ref: '__boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const AdMarkerPassthroughSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Enables ad marker passthrough for your configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
  })
  .meta({ ref: 'AdMarkerPassthrough' })

export type AdMarkerPassthrough = z.infer<typeof AdMarkerPassthroughSchema>

export const ManifestProcessingRulesSchema = z
  .object({
    AdMarkerPassthrough: z
      .intersection(
        AdMarkerPassthroughSchema,
        z
          .any()
          .meta({
            description:
              '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
  })
  .meta({ ref: 'ManifestProcessingRules' })

export type ManifestProcessingRules = z.infer<typeof ManifestProcessingRulesSchema>

export const IntegerMin1Schema = z.int().min(1).meta({ ref: '__integerMin1' })

export type IntegerMin1 = z.infer<typeof IntegerMin1Schema>

export const GetPlaybackConfigurationResponseSchema = z
  .object({
    AdDecisionServerUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
          }),
      )
      .exactOptional(),
    AvailSuppression: z
      .intersection(
        AvailSuppressionSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
          }),
      )
      .exactOptional(),
    Bumper: z
      .intersection(
        BumperSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
          }),
      )
      .exactOptional(),
    CdnConfiguration: z
      .intersection(
        CdnConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
          }),
      )
      .exactOptional(),
    ConfigurationAliases: z
      .intersection(
        ConfigurationAliasesResponseSchema,
        z
          .any()
          .meta({
            description:
              'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
          }),
      )
      .exactOptional(),
    DashConfiguration: z
      .intersection(
        DashConfigurationSchema,
        z.any().meta({ description: 'The configuration for DASH content.' }),
      )
      .exactOptional(),
    HlsConfiguration: z
      .intersection(
        HlsConfigurationSchema,
        z.any().meta({ description: 'The configuration for HLS content.' }),
      )
      .exactOptional(),
    LivePreRollConfiguration: z
      .intersection(
        LivePreRollConfigurationSchema,
        z.any().meta({ description: 'The configuration for pre-roll ad insertion.' }),
      )
      .exactOptional(),
    LogConfiguration: z
      .intersection(
        LogConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The Amazon CloudWatch log settings for a playback configuration.',
          }),
      )
      .exactOptional(),
    ManifestProcessingRules: z
      .intersection(
        ManifestProcessingRulesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the playback configuration.' }),
      )
      .exactOptional(),
    PersonalizationThresholdSeconds: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
          }),
      )
      .exactOptional(),
    PlaybackConfigurationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the playback configuration.' }),
      )
      .exactOptional(),
    PlaybackEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor. This session will use server-side reporting.',
          }),
      )
      .exactOptional(),
    SessionInitializationEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the player uses to initialize a session that uses client-side reporting.',
          }),
      )
      .exactOptional(),
    SlateAdUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    TranscodeProfileName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
          }),
      )
      .exactOptional(),
    VideoContentSourceUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPlaybackConfigurationResponse' })

export type GetPlaybackConfigurationResponse = z.infer<
  typeof GetPlaybackConfigurationResponseSchema
>

export const GetPrefetchScheduleResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the prefetch schedule.' }),
      )
      .exactOptional(),
    Consumption: z
      .intersection(
        PrefetchConsumptionSchema,
        z
          .any()
          .meta({
            description:
              'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
          }),
      )
      .exactOptional(),
    PlaybackConfigurationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the playback configuration to create the prefetch schedule for.',
          }),
      )
      .exactOptional(),
    Retrieval: z
      .intersection(
        PrefetchRetrievalSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
          }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPrefetchScheduleResponse' })

export type GetPrefetchScheduleResponse = z.infer<typeof GetPrefetchScheduleResponseSchema>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: '__listOf__string' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const AlertSchema = z
  .object({
    AlertCode: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The code for the alert. For example, <code>NOT_PROCESSED</code>.' }),
    ),
    AlertMessage: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If an alert is generated for a resource, an explanation of the reason for the alert.',
        }),
    ),
    LastModifiedTime: z.intersection(
      TimestampUnixSchema,
      z.any().meta({ description: 'The timestamp when the alert was last modified.' }),
    ),
    RelatedResourceArns: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'The Amazon Resource Names (ARNs) related to this alert.' }),
    ),
    ResourceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
  })
  .meta({ description: 'Alert configuration parameters.' })
  .meta({ ref: 'Alert' })

export type Alert = z.infer<typeof AlertSchema>

export const ListOfAlertSchema = z.array(AlertSchema).meta({ ref: '__listOfAlert' })

export type ListOfAlert = z.infer<typeof ListOfAlertSchema>

export const ListAlertsResponseSchema = z
  .object({
    Items: z
      .intersection(
        ListOfAlertSchema,
        z.any().meta({ description: 'A list of alerts that are associated with this resource.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAlertsResponse' })

export type ListAlertsResponse = z.infer<typeof ListAlertsResponseSchema>

export const ChannelSchema = z
  .object({
    Arn: z.intersection(StringSchema, z.any().meta({ description: 'The ARN of the channel.' })),
    ChannelName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the channel.' }),
    ),
    ChannelState: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Returns the state whether the channel is running or not.' }),
    ),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the channel was created.' }),
      )
      .exactOptional(),
    FillerSlate: z
      .intersection(
        SlateSourceSchema,
        z
          .any()
          .meta({
            description:
              "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the channel was last modified.' }),
      )
      .exactOptional(),
    LogConfiguration: z.intersection(
      LogConfigurationForChannelSchema,
      z.any().meta({ description: 'The log configuration.' }),
    ),
    Outputs: z.intersection(
      ResponseOutputsSchema,
      z.any().meta({ description: "The channel's output properties." }),
    ),
    PlaybackMode: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    Tier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The tier for this channel. STANDARD tier channels can contain live programs.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration parameters for a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
  })
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const ListOfChannelSchema = z.array(ChannelSchema).meta({ ref: '__listOfChannel' })

export type ListOfChannel = z.infer<typeof ListOfChannelSchema>

export const ListChannelsResponseSchema = z
  .object({
    Items: z
      .intersection(
        ListOfChannelSchema,
        z.any().meta({ description: 'A list of channels that are associated with this account.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListChannelsResponse' })

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const LiveSourceSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN for the live source.' }),
    ),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp that indicates when the live source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z.intersection(
      HttpPackageConfigurationsSchema,
      z.any().meta({ description: 'The HTTP package configurations for the live source.' }),
    ),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the live source was last modified.',
          }),
      )
      .exactOptional(),
    LiveSourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: "The name that's used to refer to a live source." }),
    ),
    SourceLocationName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the source location.' }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Live source configuration parameters.' })
  .meta({ ref: 'LiveSource' })

export type LiveSource = z.infer<typeof LiveSourceSchema>

export const ListOfLiveSourceSchema = z.array(LiveSourceSchema).meta({ ref: '__listOfLiveSource' })

export type ListOfLiveSource = z.infer<typeof ListOfLiveSourceSchema>

export const ListLiveSourcesResponseSchema = z
  .object({
    Items: z
      .intersection(
        ListOfLiveSourceSchema,
        z.any().meta({ description: 'Lists the live sources.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLiveSourcesResponse' })

export type ListLiveSourcesResponse = z.infer<typeof ListLiveSourcesResponseSchema>

export const PlaybackConfigurationSchema = z
  .object({
    AdDecisionServerUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
          }),
      )
      .exactOptional(),
    AvailSuppression: z
      .intersection(
        AvailSuppressionSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
          }),
      )
      .exactOptional(),
    Bumper: z
      .intersection(
        BumperSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
          }),
      )
      .exactOptional(),
    CdnConfiguration: z
      .intersection(
        CdnConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
          }),
      )
      .exactOptional(),
    ConfigurationAliases: z
      .intersection(
        ConfigurationAliasesResponseSchema,
        z
          .any()
          .meta({
            description:
              'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
          }),
      )
      .exactOptional(),
    DashConfiguration: z
      .intersection(
        DashConfigurationSchema,
        z.any().meta({ description: 'The configuration for a DASH source.' }),
      )
      .exactOptional(),
    HlsConfiguration: z
      .intersection(
        HlsConfigurationSchema,
        z.any().meta({ description: 'The configuration for HLS content.' }),
      )
      .exactOptional(),
    LivePreRollConfiguration: z
      .intersection(
        LivePreRollConfigurationSchema,
        z.any().meta({ description: 'The configuration for pre-roll ad insertion.' }),
      )
      .exactOptional(),
    LogConfiguration: z
      .intersection(
        LogConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The Amazon CloudWatch log settings for a playback configuration.',
          }),
      )
      .exactOptional(),
    ManifestProcessingRules: z
      .intersection(
        ManifestProcessingRulesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the playback configuration.' }),
      )
      .exactOptional(),
    PersonalizationThresholdSeconds: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
          }),
      )
      .exactOptional(),
    PlaybackConfigurationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the playback configuration.' }),
      )
      .exactOptional(),
    PlaybackEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor.',
          }),
      )
      .exactOptional(),
    SessionInitializationEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL that the player uses to initialize a session that uses client-side reporting.',
          }),
      )
      .exactOptional(),
    SlateAdUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL for a video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    TranscodeProfileName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
          }),
      )
      .exactOptional(),
    VideoContentSourceUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
  })
  .meta({ ref: 'PlaybackConfiguration' })

export type PlaybackConfiguration = z.infer<typeof PlaybackConfigurationSchema>

export const ListOfPlaybackConfigurationSchema = z
  .array(PlaybackConfigurationSchema)
  .meta({ ref: '__listOfPlaybackConfiguration' })

export type ListOfPlaybackConfiguration = z.infer<typeof ListOfPlaybackConfigurationSchema>

export const ListPlaybackConfigurationsResponseSchema = z
  .object({
    Items: z
      .intersection(
        ListOfPlaybackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Array of playback configurations. This might be all the available configurations or a subset, depending on the settings that you provide and the total number of configurations stored.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the GET list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPlaybackConfigurationsResponse' })

export type ListPlaybackConfigurationsResponse = z.infer<
  typeof ListPlaybackConfigurationsResponseSchema
>

export const PrefetchScheduleSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the prefetch schedule.' }),
    ),
    Consumption: z.intersection(
      PrefetchConsumptionSchema,
      z
        .any()
        .meta({
          description:
            'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
        }),
    ),
    PlaybackConfigurationName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the playback configuration to create the prefetch schedule for.',
        }),
    ),
    Retrieval: z.intersection(
      PrefetchRetrievalSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
        }),
    ),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
  })
  .meta({ ref: 'PrefetchSchedule' })

export type PrefetchSchedule = z.infer<typeof PrefetchScheduleSchema>

export const ListOfPrefetchScheduleSchema = z
  .array(PrefetchScheduleSchema)
  .meta({ ref: '__listOfPrefetchSchedule' })

export type ListOfPrefetchSchedule = z.infer<typeof ListOfPrefetchScheduleSchema>

export const ListPrefetchSchedulesResponseSchema = z
  .object({
    Items: z
      .intersection(
        ListOfPrefetchScheduleSchema,
        z
          .any()
          .meta({
            description:
              "Lists the prefetch schedules. An empty <code>Items</code> list doesn't mean there aren't more items to fetch, just that that page was empty.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPrefetchSchedulesResponse' })

export type ListPrefetchSchedulesResponse = z.infer<typeof ListPrefetchSchedulesResponseSchema>

export const SourceLocationSchema = z
  .object({
    AccessConfiguration: z
      .intersection(
        AccessConfigurationSchema,
        z.any().meta({ description: 'The access configuration for the source location.' }),
      )
      .exactOptional(),
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the SourceLocation.' }),
    ),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the source location was created.',
          }),
      )
      .exactOptional(),
    DefaultSegmentDeliveryConfiguration: z
      .intersection(
        DefaultSegmentDeliveryConfigurationSchema,
        z.any().meta({ description: 'The default segment delivery configuration.' }),
      )
      .exactOptional(),
    HttpConfiguration: z.intersection(
      HttpConfigurationSchema,
      z.any().meta({ description: 'The HTTP configuration for the source location.' }),
    ),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the source location was last modified.',
          }),
      )
      .exactOptional(),
    SegmentDeliveryConfigurations: z
      .intersection(
        ListOfSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({ description: 'The segment delivery configurations for the source location.' }),
      )
      .exactOptional(),
    SourceLocationName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the source location.' }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
  })
  .meta({ ref: 'SourceLocation' })

export type SourceLocation = z.infer<typeof SourceLocationSchema>

export const ListOfSourceLocationSchema = z
  .array(SourceLocationSchema)
  .meta({ ref: '__listOfSourceLocation' })

export type ListOfSourceLocation = z.infer<typeof ListOfSourceLocationSchema>

export const ListSourceLocationsResponseSchema = z
  .object({
    Items: z
      .intersection(
        ListOfSourceLocationSchema,
        z.any().meta({ description: 'A list of source locations.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSourceLocationsResponse' })

export type ListSourceLocationsResponse = z.infer<typeof ListSourceLocationsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const VodSourceSchema = z
  .object({
    Arn: z.intersection(StringSchema, z.any().meta({ description: 'The ARN for the VOD source.' })),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp that indicates when the VOD source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z.intersection(
      HttpPackageConfigurationsSchema,
      z.any().meta({ description: 'The HTTP package configurations for the VOD source.' }),
    ),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the VOD source was last modified.',
          }),
      )
      .exactOptional(),
    SourceLocationName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the source location that the VOD source is associated with.',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    VodSourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the VOD source.' }),
    ),
  })
  .meta({ description: 'VOD source configuration parameters.' })
  .meta({ ref: 'VodSource' })

export type VodSource = z.infer<typeof VodSourceSchema>

export const ListOfVodSourceSchema = z.array(VodSourceSchema).meta({ ref: '__listOfVodSource' })

export type ListOfVodSource = z.infer<typeof ListOfVodSourceSchema>

export const ListVodSourcesResponseSchema = z
  .object({
    Items: z
      .intersection(ListOfVodSourceSchema, z.any().meta({ description: 'Lists the VOD sources.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListVodSourcesResponse' })

export type ListVodSourcesResponse = z.infer<typeof ListVodSourcesResponseSchema>

export const PutChannelPolicyResponseSchema = z.object({}).meta({ ref: 'PutChannelPolicyResponse' })

export type PutChannelPolicyResponse = z.infer<typeof PutChannelPolicyResponseSchema>

export const PutPlaybackConfigurationResponseSchema = z
  .object({
    AdDecisionServerUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
          }),
      )
      .exactOptional(),
    AvailSuppression: z
      .intersection(
        AvailSuppressionSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
          }),
      )
      .exactOptional(),
    Bumper: z
      .intersection(
        BumperSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
          }),
      )
      .exactOptional(),
    CdnConfiguration: z
      .intersection(
        CdnConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
          }),
      )
      .exactOptional(),
    ConfigurationAliases: z
      .intersection(
        ConfigurationAliasesResponseSchema,
        z
          .any()
          .meta({
            description:
              'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
          }),
      )
      .exactOptional(),
    DashConfiguration: z
      .intersection(
        DashConfigurationSchema,
        z.any().meta({ description: 'The configuration for DASH content.' }),
      )
      .exactOptional(),
    HlsConfiguration: z
      .intersection(
        HlsConfigurationSchema,
        z.any().meta({ description: 'The configuration for HLS content.' }),
      )
      .exactOptional(),
    LivePreRollConfiguration: z
      .intersection(
        LivePreRollConfigurationSchema,
        z.any().meta({ description: 'The configuration for pre-roll ad insertion.' }),
      )
      .exactOptional(),
    LogConfiguration: z
      .intersection(
        LogConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The Amazon CloudWatch log settings for a playback configuration.',
          }),
      )
      .exactOptional(),
    ManifestProcessingRules: z
      .intersection(
        ManifestProcessingRulesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the playback configuration.' }),
      )
      .exactOptional(),
    PersonalizationThresholdSeconds: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
          }),
      )
      .exactOptional(),
    PlaybackConfigurationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) associated with the playback configuration.',
          }),
      )
      .exactOptional(),
    PlaybackEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The playback endpoint prefix associated with the playback configuration.',
          }),
      )
      .exactOptional(),
    SessionInitializationEndpointPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The session initialization endpoint prefix associated with the playback configuration.',
          }),
      )
      .exactOptional(),
    SlateAdUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    TranscodeProfileName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
          }),
      )
      .exactOptional(),
    VideoContentSourceUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutPlaybackConfigurationResponse' })

export type PutPlaybackConfigurationResponse = z.infer<
  typeof PutPlaybackConfigurationResponseSchema
>

export const StartChannelResponseSchema = z.object({}).meta({ ref: 'StartChannelResponse' })

export type StartChannelResponse = z.infer<typeof StartChannelResponseSchema>

export const StopChannelResponseSchema = z.object({}).meta({ ref: 'StopChannelResponse' })

export type StopChannelResponse = z.infer<typeof StopChannelResponseSchema>

export const UpdateChannelResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) associated with the channel.' }),
      )
      .exactOptional(),
    ChannelName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the channel.' }))
      .exactOptional(),
    ChannelState: z
      .intersection(
        ChannelStateSchema,
        z.any().meta({ description: 'Returns the state whether the channel is running or not.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp of when the channel was created.' }),
      )
      .exactOptional(),
    FillerSlate: z
      .intersection(
        SlateSourceSchema,
        z
          .any()
          .meta({
            description:
              "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the channel was last modified.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        ResponseOutputsSchema,
        z.any().meta({ description: "The channel's output properties." }),
      )
      .exactOptional(),
    PlaybackMode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The tier associated with this Channel.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateChannelResponse' })

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const UpdateLiveSourceResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) associated with this live source.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp that indicates when the live source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z
      .intersection(
        HttpPackageConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'A list of HTTP package configurations for the live source on this account.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the live source was last modified.',
          }),
      )
      .exactOptional(),
    LiveSourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the live source.' }))
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the source location associated with the live source.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLiveSourceResponse' })

export type UpdateLiveSourceResponse = z.infer<typeof UpdateLiveSourceResponseSchema>

export const UpdateProgramResponseSchema = z
  .object({
    AdBreaks: z
      .intersection(
        ListOfAdBreakSchema,
        z.any().meta({ description: 'The ad break configuration settings.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN to assign to the program.' }),
      )
      .exactOptional(),
    ChannelName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to the channel for this program.' }),
      )
      .exactOptional(),
    ClipRange: z
      .intersection(
        ClipRangeSchema,
        z.any().meta({ description: 'The clip range configuration settings.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The time the program was created.' }),
      )
      .exactOptional(),
    DurationMillis: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The duration of the live program in milliseconds.' }),
      )
      .exactOptional(),
    LiveSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the LiveSource for this Program.' }),
      )
      .exactOptional(),
    ProgramName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name to assign to this program.' }),
      )
      .exactOptional(),
    ScheduledStartTime: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The scheduled start time for this Program.' }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name to assign to the source location for this program.' }),
      )
      .exactOptional(),
    VodSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The name that's used to refer to a VOD source." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProgramResponse' })

export type UpdateProgramResponse = z.infer<typeof UpdateProgramResponseSchema>

export const UpdateProgramTransitionSchema = z
  .object({
    DurationMillis: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The duration of the live program in seconds.' }),
      )
      .exactOptional(),
    ScheduledStartTimeMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the program is scheduled to start, in epoch milliseconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Program transition configuration.' })
  .meta({ ref: 'UpdateProgramTransition' })

export type UpdateProgramTransition = z.infer<typeof UpdateProgramTransitionSchema>

export const UpdateSourceLocationResponseSchema = z
  .object({
    AccessConfiguration: z
      .intersection(
        AccessConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) associated with the source location.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the source location was created.',
          }),
      )
      .exactOptional(),
    DefaultSegmentDeliveryConfiguration: z
      .intersection(
        DefaultSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The optional configuration for the host server that serves segments.',
          }),
      )
      .exactOptional(),
    HttpConfiguration: z
      .intersection(
        HttpConfigurationSchema,
        z.any().meta({ description: 'The HTTP configuration for the source location.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the source location was last modified.',
          }),
      )
      .exactOptional(),
    SegmentDeliveryConfigurations: z
      .intersection(
        ListOfSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
          }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the source location.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSourceLocationResponse' })

export type UpdateSourceLocationResponse = z.infer<typeof UpdateSourceLocationResponseSchema>

export const UpdateVodSourceResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) associated with the VOD source.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp that indicates when the VOD source was created.' }),
      )
      .exactOptional(),
    HttpPackageConfigurations: z
      .intersection(
        HttpPackageConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'A list of HTTP package configurations for the VOD source on this account.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the VOD source was last modified.',
          }),
      )
      .exactOptional(),
    SourceLocationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the source location associated with the VOD source.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    VodSourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the VOD source.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateVodSourceResponse' })

export type UpdateVodSourceResponse = z.infer<typeof UpdateVodSourceResponseSchema>

export const ConfigurationAliasesRequestSchema = z
  .record(z.string(), MapOfStringSchema)
  .meta({ description: 'The predefined aliases for dynamic variables.' })
  .meta({ ref: 'ConfigurationAliasesRequest' })

export type ConfigurationAliasesRequest = z.infer<typeof ConfigurationAliasesRequestSchema>

export const ConfigureLogsForChannelRequestSchema = z
  .object({
    ChannelName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the channel.' }),
    ),
    LogTypes: z.intersection(
      LogTypesSchema,
      z.any().meta({ description: 'The types of logs to collect.' }),
    ),
  })
  .meta({ ref: 'ConfigureLogsForChannelRequest' })

export type ConfigureLogsForChannelRequest = z.infer<typeof ConfigureLogsForChannelRequestSchema>

export const ConfigureLogsForPlaybackConfigurationRequestSchema = z
  .object({
    PercentEnabled: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
        }),
    ),
    PlaybackConfigurationName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the playback configuration.' }),
    ),
  })
  .meta({ description: 'Configures Amazon CloudWatch log settings for a playback configuration.' })
  .meta({ ref: 'ConfigureLogsForPlaybackConfigurationRequest' })

export type ConfigureLogsForPlaybackConfigurationRequest = z.infer<
  typeof ConfigureLogsForPlaybackConfigurationRequestSchema
>

export const RequestOutputsSchema = z
  .array(RequestOutputItemSchema)
  .meta({ description: 'An object that represents an object in the CreateChannel request.' })
  .meta({ ref: 'RequestOutputs' })

export type RequestOutputs = z.infer<typeof RequestOutputsSchema>

export const PlaybackModeSchema = z.enum(['LOOP', 'LINEAR']).meta({ ref: 'PlaybackMode' })

export type PlaybackMode = z.infer<typeof PlaybackModeSchema>

export const TierSchema = z.enum(['BASIC', 'STANDARD']).meta({ ref: 'Tier' })

export type Tier = z.infer<typeof TierSchema>

export const CreateChannelRequestSchema = z
  .object({
    FillerSlate: z
      .intersection(
        SlateSourceSchema,
        z
          .any()
          .meta({
            description:
              "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
          }),
      )
      .exactOptional(),
    Outputs: z.intersection(
      RequestOutputsSchema,
      z.any().meta({ description: "The channel's output properties." }),
    ),
    PlaybackMode: z.intersection(
      PlaybackModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(TierSchema, z.any().meta({ description: 'The tier of the channel.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateChannelRequest' })

export type CreateChannelRequest = z.infer<typeof CreateChannelRequestSchema>

export const CreateLiveSourceRequestSchema = z
  .object({
    HttpPackageConfigurations: z.intersection(
      HttpPackageConfigurationsSchema,
      z
        .any()
        .meta({
          description: 'A list of HTTP package configuration parameters for this live source.',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLiveSourceRequest' })

export type CreateLiveSourceRequest = z.infer<typeof CreateLiveSourceRequestSchema>

export const CreatePrefetchScheduleRequestSchema = z
  .object({
    Consumption: z.intersection(
      PrefetchConsumptionSchema,
      z
        .any()
        .meta({
          description:
            "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
        }),
    ),
    Retrieval: z.intersection(
      PrefetchRetrievalSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
        }),
    ),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePrefetchScheduleRequest' })

export type CreatePrefetchScheduleRequest = z.infer<typeof CreatePrefetchScheduleRequestSchema>

export const ScheduleConfigurationSchema = z
  .object({
    ClipRange: z
      .intersection(
        ClipRangeSchema,
        z.any().meta({ description: 'Program clip range configuration.' }),
      )
      .exactOptional(),
    Transition: z.intersection(
      TransitionSchema,
      z.any().meta({ description: 'Program transition configurations.' }),
    ),
  })
  .meta({
    description:
      'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
  })
  .meta({ ref: 'ScheduleConfiguration' })

export type ScheduleConfiguration = z.infer<typeof ScheduleConfigurationSchema>

export const CreateProgramRequestSchema = z
  .object({
    AdBreaks: z
      .intersection(
        ListOfAdBreakSchema,
        z.any().meta({ description: 'The ad break configuration settings.' }),
      )
      .exactOptional(),
    LiveSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the LiveSource for this Program.' }),
      )
      .exactOptional(),
    ScheduleConfiguration: z.intersection(
      ScheduleConfigurationSchema,
      z.any().meta({ description: 'The schedule configuration settings.' }),
    ),
    SourceLocationName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the source location.' }),
    ),
    VodSourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The name that's used to refer to a VOD source." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProgramRequest' })

export type CreateProgramRequest = z.infer<typeof CreateProgramRequestSchema>

export const CreateSourceLocationRequestSchema = z
  .object({
    AccessConfiguration: z
      .intersection(
        AccessConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
          }),
      )
      .exactOptional(),
    DefaultSegmentDeliveryConfiguration: z
      .intersection(
        DefaultSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({ description: 'The optional configuration for the server that serves segments.' }),
      )
      .exactOptional(),
    HttpConfiguration: z.intersection(
      HttpConfigurationSchema,
      z.any().meta({ description: "The source's HTTP package configurations." }),
    ),
    SegmentDeliveryConfigurations: z
      .intersection(
        ListOfSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A list of the segment delivery configurations associated with this resource.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSourceLocationRequest' })

export type CreateSourceLocationRequest = z.infer<typeof CreateSourceLocationRequestSchema>

export const CreateVodSourceRequestSchema = z
  .object({
    HttpPackageConfigurations: z.intersection(
      HttpPackageConfigurationsSchema,
      z
        .any()
        .meta({
          description: 'A list of HTTP package configuration parameters for this VOD source.',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateVodSourceRequest' })

export type CreateVodSourceRequest = z.infer<typeof CreateVodSourceRequestSchema>

export const DashConfigurationForPutSchema = z
  .object({
    MpdLocation: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
          }),
      )
      .exactOptional(),
    OriginManifestType: z
      .intersection(
        OriginManifestTypeSchema,
        z
          .any()
          .meta({
            description:
              'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for DASH PUT operations.' })
  .meta({ ref: 'DashConfigurationForPut' })

export type DashConfigurationForPut = z.infer<typeof DashConfigurationForPutSchema>

export const DeleteChannelPolicyRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteChannelPolicyRequest' })

export type DeleteChannelPolicyRequest = z.infer<typeof DeleteChannelPolicyRequestSchema>

export const DeleteChannelRequestSchema = z.object({}).meta({ ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const DeleteLiveSourceRequestSchema = z.object({}).meta({ ref: 'DeleteLiveSourceRequest' })

export type DeleteLiveSourceRequest = z.infer<typeof DeleteLiveSourceRequestSchema>

export const DeletePlaybackConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DeletePlaybackConfigurationRequest' })

export type DeletePlaybackConfigurationRequest = z.infer<
  typeof DeletePlaybackConfigurationRequestSchema
>

export const DeletePrefetchScheduleRequestSchema = z
  .object({})
  .meta({ ref: 'DeletePrefetchScheduleRequest' })

export type DeletePrefetchScheduleRequest = z.infer<typeof DeletePrefetchScheduleRequestSchema>

export const DeleteProgramRequestSchema = z.object({}).meta({ ref: 'DeleteProgramRequest' })

export type DeleteProgramRequest = z.infer<typeof DeleteProgramRequestSchema>

export const DeleteSourceLocationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteSourceLocationRequest' })

export type DeleteSourceLocationRequest = z.infer<typeof DeleteSourceLocationRequestSchema>

export const DeleteVodSourceRequestSchema = z.object({}).meta({ ref: 'DeleteVodSourceRequest' })

export type DeleteVodSourceRequest = z.infer<typeof DeleteVodSourceRequestSchema>

export const DescribeChannelRequestSchema = z.object({}).meta({ ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = z.infer<typeof DescribeChannelRequestSchema>

export const DescribeLiveSourceRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeLiveSourceRequest' })

export type DescribeLiveSourceRequest = z.infer<typeof DescribeLiveSourceRequestSchema>

export const DescribeProgramRequestSchema = z.object({}).meta({ ref: 'DescribeProgramRequest' })

export type DescribeProgramRequest = z.infer<typeof DescribeProgramRequestSchema>

export const DescribeSourceLocationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeSourceLocationRequest' })

export type DescribeSourceLocationRequest = z.infer<typeof DescribeSourceLocationRequestSchema>

export const DescribeVodSourceRequestSchema = z.object({}).meta({ ref: 'DescribeVodSourceRequest' })

export type DescribeVodSourceRequest = z.infer<typeof DescribeVodSourceRequestSchema>

export const GetChannelPolicyRequestSchema = z.object({}).meta({ ref: 'GetChannelPolicyRequest' })

export type GetChannelPolicyRequest = z.infer<typeof GetChannelPolicyRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetChannelScheduleRequestSchema = z
  .object({})
  .meta({ ref: 'GetChannelScheduleRequest' })

export type GetChannelScheduleRequest = z.infer<typeof GetChannelScheduleRequestSchema>

export const GetPlaybackConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'GetPlaybackConfigurationRequest' })

export type GetPlaybackConfigurationRequest = z.infer<typeof GetPlaybackConfigurationRequestSchema>

export const GetPrefetchScheduleRequestSchema = z
  .object({})
  .meta({ ref: 'GetPrefetchScheduleRequest' })

export type GetPrefetchScheduleRequest = z.infer<typeof GetPrefetchScheduleRequestSchema>

export const ListAlertsRequestSchema = z.object({}).meta({ ref: 'ListAlertsRequest' })

export type ListAlertsRequest = z.infer<typeof ListAlertsRequestSchema>

export const ListChannelsRequestSchema = z.object({}).meta({ ref: 'ListChannelsRequest' })

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const ListLiveSourcesRequestSchema = z.object({}).meta({ ref: 'ListLiveSourcesRequest' })

export type ListLiveSourcesRequest = z.infer<typeof ListLiveSourcesRequestSchema>

export const ListPlaybackConfigurationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListPlaybackConfigurationsRequest' })

export type ListPlaybackConfigurationsRequest = z.infer<
  typeof ListPlaybackConfigurationsRequestSchema
>

export const IntegerMin1Max100Schema = z.int().min(1).max(100).meta({ ref: '__integerMin1Max100' })

export type IntegerMin1Max100 = z.infer<typeof IntegerMin1Max100Schema>

export const ListPrefetchSchedulesRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        IntegerMin1Max100Schema,
        z
          .any()
          .meta({
            description:
              'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
          }),
      )
      .exactOptional(),
    StreamId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPrefetchSchedulesRequest' })

export type ListPrefetchSchedulesRequest = z.infer<typeof ListPrefetchSchedulesRequestSchema>

export const ListSourceLocationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListSourceLocationsRequest' })

export type ListSourceLocationsRequest = z.infer<typeof ListSourceLocationsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListVodSourcesRequestSchema = z.object({}).meta({ ref: 'ListVodSourcesRequest' })

export type ListVodSourcesRequest = z.infer<typeof ListVodSourcesRequestSchema>

export const PutChannelPolicyRequestSchema = z
  .object({
    Policy: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Adds an IAM role that determines the permissions of your channel.' }),
    ),
  })
  .meta({ ref: 'PutChannelPolicyRequest' })

export type PutChannelPolicyRequest = z.infer<typeof PutChannelPolicyRequestSchema>

export const PutPlaybackConfigurationRequestSchema = z
  .object({
    AdDecisionServerUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
          }),
      )
      .exactOptional(),
    AvailSuppression: z
      .intersection(
        AvailSuppressionSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
          }),
      )
      .exactOptional(),
    Bumper: z
      .intersection(
        BumperSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
          }),
      )
      .exactOptional(),
    CdnConfiguration: z
      .intersection(
        CdnConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
          }),
      )
      .exactOptional(),
    ConfigurationAliases: z
      .intersection(
        ConfigurationAliasesRequestSchema,
        z
          .any()
          .meta({
            description:
              'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
          }),
      )
      .exactOptional(),
    DashConfiguration: z
      .intersection(
        DashConfigurationForPutSchema,
        z.any().meta({ description: 'The configuration for DASH content.' }),
      )
      .exactOptional(),
    LivePreRollConfiguration: z
      .intersection(
        LivePreRollConfigurationSchema,
        z.any().meta({ description: 'The configuration for pre-roll ad insertion.' }),
      )
      .exactOptional(),
    ManifestProcessingRules: z
      .intersection(
        ManifestProcessingRulesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier for the playback configuration.' }),
    ),
    PersonalizationThresholdSeconds: z
      .intersection(
        IntegerMin1Schema,
        z
          .any()
          .meta({
            description:
              'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
          }),
      )
      .exactOptional(),
    SlateAdUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      )
      .exactOptional(),
    TranscodeProfileName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
          }),
      )
      .exactOptional(),
    VideoContentSourceUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutPlaybackConfigurationRequest' })

export type PutPlaybackConfigurationRequest = z.infer<typeof PutPlaybackConfigurationRequestSchema>

export const StartChannelRequestSchema = z.object({}).meta({ ref: 'StartChannelRequest' })

export type StartChannelRequest = z.infer<typeof StartChannelRequestSchema>

export const StopChannelRequestSchema = z.object({}).meta({ ref: 'StopChannelRequest' })

export type StopChannelRequest = z.infer<typeof StopChannelRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = z
  .object({
    FillerSlate: z
      .intersection(
        SlateSourceSchema,
        z
          .any()
          .meta({
            description:
              "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
          }),
      )
      .exactOptional(),
    Outputs: z.intersection(
      RequestOutputsSchema,
      z.any().meta({ description: "The channel's output properties." }),
    ),
  })
  .meta({ ref: 'UpdateChannelRequest' })

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

export const UpdateLiveSourceRequestSchema = z
  .object({
    HttpPackageConfigurations: z.intersection(
      HttpPackageConfigurationsSchema,
      z
        .any()
        .meta({
          description: 'A list of HTTP package configurations for the live source on this account.',
        }),
    ),
  })
  .meta({ ref: 'UpdateLiveSourceRequest' })

export type UpdateLiveSourceRequest = z.infer<typeof UpdateLiveSourceRequestSchema>

export const UpdateProgramScheduleConfigurationSchema = z
  .object({
    ClipRange: z
      .intersection(
        ClipRangeSchema,
        z.any().meta({ description: 'Program clip range configuration.' }),
      )
      .exactOptional(),
    Transition: z
      .intersection(
        UpdateProgramTransitionSchema,
        z.any().meta({ description: 'Program transition configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Schedule configuration parameters.' })
  .meta({ ref: 'UpdateProgramScheduleConfiguration' })

export type UpdateProgramScheduleConfiguration = z.infer<
  typeof UpdateProgramScheduleConfigurationSchema
>

export const UpdateProgramRequestSchema = z
  .object({
    AdBreaks: z
      .intersection(
        ListOfAdBreakSchema,
        z.any().meta({ description: 'The ad break configuration settings.' }),
      )
      .exactOptional(),
    ScheduleConfiguration: z.intersection(
      UpdateProgramScheduleConfigurationSchema,
      z.any().meta({ description: 'The schedule configuration settings.' }),
    ),
  })
  .meta({ ref: 'UpdateProgramRequest' })

export type UpdateProgramRequest = z.infer<typeof UpdateProgramRequestSchema>

export const UpdateSourceLocationRequestSchema = z
  .object({
    AccessConfiguration: z
      .intersection(
        AccessConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
          }),
      )
      .exactOptional(),
    DefaultSegmentDeliveryConfiguration: z
      .intersection(
        DefaultSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The optional configuration for the host server that serves segments.',
          }),
      )
      .exactOptional(),
    HttpConfiguration: z.intersection(
      HttpConfigurationSchema,
      z.any().meta({ description: 'The HTTP configuration for the source location.' }),
    ),
    SegmentDeliveryConfigurations: z
      .intersection(
        ListOfSegmentDeliveryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A list of the segment delivery configurations associated with this resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateSourceLocationRequest' })

export type UpdateSourceLocationRequest = z.infer<typeof UpdateSourceLocationRequestSchema>

export const UpdateVodSourceRequestSchema = z
  .object({
    HttpPackageConfigurations: z.intersection(
      HttpPackageConfigurationsSchema,
      z
        .any()
        .meta({
          description: 'A list of HTTP package configurations for the VOD source on this account.',
        }),
    ),
  })
  .meta({ ref: 'UpdateVodSourceRequest' })

export type UpdateVodSourceRequest = z.infer<typeof UpdateVodSourceRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
