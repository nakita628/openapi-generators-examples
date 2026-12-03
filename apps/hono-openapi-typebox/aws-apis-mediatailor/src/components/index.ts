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

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const LogTypeSchema = Type.Literal('AS_RUN', { ref: 'LogType' })

export type LogType = Static<typeof LogTypeSchema>

export const LogTypesSchema = Type.Array(LogTypeSchema, { ref: 'LogTypes' })

export type LogTypes = Static<typeof LogTypesSchema>

export const ConfigureLogsForChannelResponseSchema = Type.Object(
  {
    ChannelName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the channel.' })]),
    ),
    LogTypes: Type.Optional(
      Type.Intersect([LogTypesSchema, Type.Any({ description: 'The types of logs collected.' })]),
    ),
  },
  { ref: 'ConfigureLogsForChannelResponse' },
)

export type ConfigureLogsForChannelResponse = Static<typeof ConfigureLogsForChannelResponseSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const ConfigureLogsForPlaybackConfigurationResponseSchema = Type.Object(
  {
    PercentEnabled: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account.',
      }),
    ]),
    PlaybackConfigurationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the playback configuration.' }),
      ]),
    ),
  },
  { ref: 'ConfigureLogsForPlaybackConfigurationResponse' },
)

export type ConfigureLogsForPlaybackConfigurationResponse = Static<
  typeof ConfigureLogsForPlaybackConfigurationResponseSchema
>

export const ChannelStateSchema = Type.Union([Type.Literal('RUNNING'), Type.Literal('STOPPED')], {
  ref: 'ChannelState',
})

export type ChannelState = Static<typeof ChannelStateSchema>

export const TimestampUnixSchema = Type.String({ ref: '__timestampUnix', format: 'date-time' })

export type TimestampUnix = Static<typeof TimestampUnixSchema>

export const SlateSourceSchema = Type.Object(
  {
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source location where the slate VOD source is stored.',
        }),
      ]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
        }),
      ]),
    ),
  },
  { ref: 'SlateSource', description: 'Slate VOD source configuration.' },
)

export type SlateSource = Static<typeof SlateSourceSchema>

export const DashPlaylistSettingsSchema = Type.Object(
  {
    ManifestWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
        }),
      ]),
    ),
    MinBufferTimeSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Minimum amount of content (measured in seconds) that a player must keep available in the buffer. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
        }),
      ]),
    ),
    MinUpdatePeriodSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Minimum amount of time (in seconds) that the player should wait before requesting updates to the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
        }),
      ]),
    ),
    SuggestedPresentationDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Amount of time (in seconds) that the player should be from the live point at the end of the manifest. Minimum value: <code>2</code> seconds. Maximum value: <code>60</code> seconds.',
        }),
      ]),
    ),
  },
  { ref: 'DashPlaylistSettings', description: 'Dash manifest configuration parameters.' },
)

export type DashPlaylistSettings = Static<typeof DashPlaylistSettingsSchema>

export const HlsPlaylistSettingsSchema = Type.Object(
  {
    ManifestWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total duration (in seconds) of each manifest. Minimum value: <code>30</code> seconds. Maximum value: <code>3600</code> seconds.',
        }),
      ]),
    ),
  },
  { ref: 'HlsPlaylistSettings', description: 'HLS playlist configuration parameters.' },
)

export type HlsPlaylistSettings = Static<typeof HlsPlaylistSettingsSchema>

export const ResponseOutputItemSchema = Type.Object(
  {
    DashPlaylistSettings: Type.Optional(
      Type.Intersect([
        DashPlaylistSettingsSchema,
        Type.Any({ description: 'DASH manifest configuration settings.' }),
      ]),
    ),
    HlsPlaylistSettings: Type.Optional(
      Type.Intersect([
        HlsPlaylistSettingsSchema,
        Type.Any({ description: 'HLS manifest configuration settings.' }),
      ]),
    ),
    ManifestName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The name of the manifest for the channel that will appear in the channel output's playback URL.",
      }),
    ]),
    PlaybackUrl: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The URL used for playback by content players.' }),
    ]),
    SourceGroup: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A string used to associate a package configuration source group with a channel output.',
      }),
    ]),
  },
  { ref: 'ResponseOutputItem', description: 'The output item response.' },
)

export type ResponseOutputItem = Static<typeof ResponseOutputItemSchema>

export const ResponseOutputsSchema = Type.Array(ResponseOutputItemSchema, {
  ref: 'ResponseOutputs',
})

export type ResponseOutputs = Static<typeof ResponseOutputsSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: '__mapOf__string',
})

export type MapOfString = Static<typeof MapOfStringSchema>

export const CreateChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) to assign to the channel.' }),
      ]),
    ),
    ChannelName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the channel.' }),
      ]),
    ),
    ChannelState: Type.Optional(
      Type.Intersect([
        ChannelStateSchema,
        Type.Any({ description: 'Indicates whether the channel is in a running state or not.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the channel was created.' }),
      ]),
    ),
    FillerSlate: Type.Optional(
      Type.Intersect([
        SlateSourceSchema,
        Type.Any({
          description:
            'Contains information about the slate used to fill gaps between programs in the schedule.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the channel was last modified.' }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        ResponseOutputsSchema,
        Type.Any({ description: 'The output properties to assign to the channel.' }),
      ]),
    ),
    PlaybackMode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The playback mode to assign to the channel.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The tier of the channel.' })]),
    ),
  },
  { ref: 'CreateChannelResponse' },
)

export type CreateChannelResponse = Static<typeof CreateChannelResponseSchema>

export const RequestOutputItemSchema = Type.Object(
  {
    DashPlaylistSettings: Type.Optional(
      Type.Intersect([
        DashPlaylistSettingsSchema,
        Type.Any({ description: 'DASH manifest configuration parameters.' }),
      ]),
    ),
    HlsPlaylistSettings: Type.Optional(
      Type.Intersect([
        HlsPlaylistSettingsSchema,
        Type.Any({ description: 'HLS playlist configuration parameters.' }),
      ]),
    ),
    ManifestName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the manifest for the channel. The name appears in the <code>PlaybackUrl</code>.',
      }),
    ]),
    SourceGroup: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A string used to match which <code>HttpPackageConfiguration</code> is used for each <code>VodSource</code>.',
      }),
    ]),
  },
  { ref: 'RequestOutputItem', description: 'The output configuration for this channel.' },
)

export type RequestOutputItem = Static<typeof RequestOutputItemSchema>

export const TypeSchema = Type.Union([Type.Literal('DASH'), Type.Literal('HLS')], { ref: 'Type' })

export type TypeType = Static<typeof TypeSchema>

export const HttpPackageConfigurationSchema = Type.Object(
  {
    Path: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The relative path to the URL for this VOD source. This is combined with <code>SourceLocation::HttpConfiguration::BaseUrl</code> to form a valid URL.',
      }),
    ]),
    SourceGroup: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the source group. This has to match one of the <code>Channel::Outputs::SourceGroup</code>.',
      }),
    ]),
    Type: Type.Intersect([
      TypeSchema,
      Type.Any({
        description:
          'The streaming protocol for this package configuration. Supported values are <code>HLS</code> and <code>DASH</code>.',
      }),
    ]),
  },
  {
    ref: 'HttpPackageConfiguration',
    description: 'The HTTP package configuration properties for the requested VOD source.',
  },
)

export type HttpPackageConfiguration = Static<typeof HttpPackageConfigurationSchema>

export const HttpPackageConfigurationsSchema = Type.Array(HttpPackageConfigurationSchema, {
  ref: 'HttpPackageConfigurations',
  description: "The VOD source's HTTP package configuration settings.",
})

export type HttpPackageConfigurations = Static<typeof HttpPackageConfigurationsSchema>

export const CreateLiveSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN to assign to the live source.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the live source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Optional(
      Type.Intersect([
        HttpPackageConfigurationsSchema,
        Type.Any({
          description: 'A list of HTTP package configuration parameters for this live source.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the live source was last modified.' }),
      ]),
    ),
    LiveSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the live source.' }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the source location of the live source.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLiveSourceResponse' },
)

export type CreateLiveSourceResponse = Static<typeof CreateLiveSourceResponseSchema>

export const OperatorSchema = Type.Literal('EQUALS', { ref: 'Operator' })

export type Operator = Static<typeof OperatorSchema>

export const AvailMatchingCriteriaSchema = Type.Object(
  {
    DynamicVariable: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The dynamic variable(s) that MediaTailor should use as avail matching criteria. MediaTailor only places the prefetched ads into the avail if the avail matches the criteria defined by the dynamic variable. For information about dynamic variables, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">Using dynamic ad variables</a> in the <i>MediaTailor User Guide</i>.</p> <p>You can include up to 100 dynamic variables.</p>',
      }),
    ]),
    Operator: Type.Intersect([
      OperatorSchema,
      Type.Any({
        description:
          'For the <code>DynamicVariable</code> specified in <code>AvailMatchingCriteria</code>, the Operator that is used for the comparison.',
      }),
    ]),
  },
  {
    ref: 'AvailMatchingCriteria',
    description:
      "<p>MediaTailor only places (consumes) prefetched ads if the ad break meets the criteria defined by the dynamic variables. This gives you granular control over which ad break to place the prefetched ads into.</p> <p>As an example, let's say that you set <code>DynamicVariable</code> to <code>scte.event_id</code> and <code>Operator</code> to <code>EQUALS</code>, and your playback configuration has an ADS URL of <code>https://my.ads.server.com/path?&amp;podId=[scte.avail_num]&amp;event=[scte.event_id]&amp;duration=[session.avail_duration_secs]</code>. And the prefetch request to the ADS contains these values <code>https://my.ads.server.com/path?&amp;podId=3&amp;event=my-awesome-event&amp;duration=30</code>. MediaTailor will only insert the prefetched ads into the ad break if has a SCTE marker with an event id of <code>my-awesome-event</code>, since it must match the event id that MediaTailor uses to query the ADS.</p> <p>You can specify up to five <code>AvailMatchingCriteria</code>. If you specify multiple <code>AvailMatchingCriteria</code>, MediaTailor combines them to match using a logical <code>AND</code>. You can model logical <code>OR</code> combinations by creating multiple prefetch schedules.</p>",
  },
)

export type AvailMatchingCriteria = Static<typeof AvailMatchingCriteriaSchema>

export const ListOfAvailMatchingCriteriaSchema = Type.Array(AvailMatchingCriteriaSchema, {
  ref: '__listOfAvailMatchingCriteria',
})

export type ListOfAvailMatchingCriteria = Static<typeof ListOfAvailMatchingCriteriaSchema>

export const PrefetchConsumptionSchema = Type.Object(
  {
    AvailMatchingCriteria: Type.Optional(
      Type.Intersect([
        ListOfAvailMatchingCriteriaSchema,
        Type.Any({
          description:
            'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
        }),
      ]),
    ),
    EndTime: Type.Intersect([
      TimestampUnixSchema,
      Type.Any({
        description:
          "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
      }),
    ]),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description:
            "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
        }),
      ]),
    ),
  },
  {
    ref: 'PrefetchConsumption',
    description:
      'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
  },
)

export type PrefetchConsumption = Static<typeof PrefetchConsumptionSchema>

export const PrefetchRetrievalSchema = Type.Object(
  {
    DynamicVariables: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
        }),
      ]),
    ),
    EndTime: Type.Intersect([
      TimestampUnixSchema,
      Type.Any({
        description:
          'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
      }),
    ]),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description:
            'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
        }),
      ]),
    ),
  },
  {
    ref: 'PrefetchRetrieval',
    description:
      'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
  },
)

export type PrefetchRetrieval = Static<typeof PrefetchRetrievalSchema>

export const CreatePrefetchScheduleResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN to assign to the prefetch schedule.' }),
      ]),
    ),
    Consumption: Type.Optional(
      Type.Intersect([
        PrefetchConsumptionSchema,
        Type.Any({
          description:
            "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the prefetch schedule.' }),
      ]),
    ),
    PlaybackConfigurationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the playback configuration.' }),
      ]),
    ),
    Retrieval: Type.Optional(
      Type.Intersect([
        PrefetchRetrievalSchema,
        Type.Any({
          description:
            'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
        }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePrefetchScheduleResponse' },
)

export type CreatePrefetchScheduleResponse = Static<typeof CreatePrefetchScheduleResponseSchema>

export const MessageTypeSchema = Type.Union(
  [Type.Literal('SPLICE_INSERT'), Type.Literal('TIME_SIGNAL')],
  { ref: 'MessageType' },
)

export type MessageType = Static<typeof MessageTypeSchema>

export const LongSchema = Type.Integer({ ref: '__long' })

export type Long = Static<typeof LongSchema>

export const SpliceInsertMessageSchema = Type.Object(
  {
    AvailNum: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'This is written to <code>splice_insert.avail_num</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
        }),
      ]),
    ),
    AvailsExpected: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'This is written to <code>splice_insert.avails_expected</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
        }),
      ]),
    ),
    SpliceEventId: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'This is written to <code>splice_insert.splice_event_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>1</code>.',
        }),
      ]),
    ),
    UniqueProgramId: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'This is written to <code>splice_insert.unique_program_id</code>, as defined in section 9.7.3.1 of the SCTE-35 specification. The default value is <code>0</code>. Values must be between <code>0</code> and <code>256</code>, inclusive.',
        }),
      ]),
    ),
  },
  { ref: 'SpliceInsertMessage', description: 'Splice insert message configuration.' },
)

export type SpliceInsertMessage = Static<typeof SpliceInsertMessageSchema>

export const Integer2Schema = Type.Integer({ ref: 'Integer' })

export type Integer2 = Static<typeof Integer2Schema>

export const String2Schema = Type.String({ ref: 'String' })

export type String2 = Static<typeof String2Schema>

export const SegmentationDescriptorSchema = Type.Object(
  {
    SegmentNum: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({
          description:
            'The segment number to assign to the <code>segmentation_descriptor.segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
        }),
      ]),
    ),
    SegmentationEventId: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({
          description:
            'The Event Identifier to assign to the <code>segmentation_descriptor.segmentation_event_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The default value is 1.',
        }),
      ]),
    ),
    SegmentationTypeId: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({
          description:
            'The Type Identifier to assign to the <code>segmentation_descriptor.segmentation_type_id</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 48.',
        }),
      ]),
    ),
    SegmentationUpid: Type.Optional(
      Type.Intersect([
        String2Schema,
        Type.Any({
          description:
            'The Upid to assign to the <code>segmentation_descriptor.segmentation_upid</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The value must be a hexadecimal string containing only the characters 0 though 9 and A through F. The default value is "" (an empty string).',
        }),
      ]),
    ),
    SegmentationUpidType: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({
          description:
            'The Upid Type to assign to the <code>segmentation_descriptor.segmentation_upid_type</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is 14.',
        }),
      ]),
    ),
    SegmentsExpected: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({
          description:
            'The number of segments expected, which is assigned to the <code>segmentation_descriptor.segments_expectedS</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.',
        }),
      ]),
    ),
    SubSegmentNum: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({
          description:
            'The sub-segment number to assign to the <code>segmentation_descriptor.sub_segment_num</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The defualt value is null.',
        }),
      ]),
    ),
    SubSegmentsExpected: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({
          description:
            'The number of sub-segments expected, which is assigned to the <code>segmentation_descriptor.sub_segments_expected</code> message, as defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'SegmentationDescriptor',
    description:
      "<p>The <code>segmentation_descriptor</code> message can contain advanced metadata fields, like content identifiers, to convey a wide range of information about the ad break. MediaTailor writes the ad metadata in the egress manifest as part of the <code>EXT-X-DATERANGE</code> or <code>EventStream</code> ad marker's SCTE-35 data.</p> <p> <code>segmentation_descriptor</code> messages must be sent with the <code>time_signal</code> message type.</p> <p>See the <code>segmentation_descriptor()</code> table of the 2022 SCTE-35 specification for more information.</p>",
  },
)

export type SegmentationDescriptor = Static<typeof SegmentationDescriptorSchema>

export const SegmentationDescriptorListSchema = Type.Array(SegmentationDescriptorSchema, {
  ref: 'SegmentationDescriptorList',
})

export type SegmentationDescriptorList = Static<typeof SegmentationDescriptorListSchema>

export const TimeSignalMessageSchema = Type.Object(
  {
    SegmentationDescriptors: Type.Optional(
      Type.Intersect([
        SegmentationDescriptorListSchema,
        Type.Any({
          description:
            'The configurations for the SCTE-35 <code>segmentation_descriptor</code> message(s) sent with the <code>time_signal</code> message.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeSignalMessage',
    description:
      '<p>The SCTE-35 <code>time_signal</code> message can be sent with one or more <code>segmentation_descriptor</code> messages. A <code>time_signal</code> message can be sent only if a single <code>segmentation_descriptor</code> message is sent.</p> <p>The <code>time_signal</code> message contains only the <code>splice_time</code> field which is constructed using a given presentation timestamp. When sending a <code>time_signal</code> message, the <code>splice_command_type</code> field in the <code>splice_info_section</code> message is set to 6 (0x06).</p> <p>See the <code>time_signal()</code> table of the 2022 SCTE-35 specification for more information.</p>',
  },
)

export type TimeSignalMessage = Static<typeof TimeSignalMessageSchema>

export const AdBreakSchema = Type.Object(
  {
    MessageType: Type.Optional(
      Type.Intersect([
        MessageTypeSchema,
        Type.Any({
          description:
            'The SCTE-35 ad insertion type. Accepted value: <code>SPLICE_INSERT</code>, <code>TIME_SIGNAL</code>.',
        }),
      ]),
    ),
    OffsetMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'How long (in milliseconds) after the beginning of the program that an ad starts. This value must fall within 100ms of a segment boundary, otherwise the ad break will be skipped.',
        }),
      ]),
    ),
    Slate: Type.Optional(
      Type.Intersect([
        SlateSourceSchema,
        Type.Any({ description: 'Ad break slate configuration.' }),
      ]),
    ),
    SpliceInsertMessage: Type.Optional(
      Type.Intersect([
        SpliceInsertMessageSchema,
        Type.Any({
          description:
            'This defines the SCTE-35 <code>splice_insert()</code> message inserted around the ad. For information about using <code>splice_insert()</code>, see the SCTE-35 specficiaiton, section 9.7.3.1.',
        }),
      ]),
    ),
    TimeSignalMessage: Type.Optional(
      Type.Intersect([
        TimeSignalMessageSchema,
        Type.Any({
          description:
            "<p>Defines the SCTE-35 <code>time_signal</code> message inserted around the ad.</p> <p>Programs on a channel's schedule can be configured with one or more ad breaks. You can attach a <code>splice_insert</code> SCTE-35 message to the ad break. This message provides basic metadata about the ad break.</p> <p>See section 9.7.4 of the 2022 SCTE-35 specification for more information.</p>",
        }),
      ]),
    ),
  },
  { ref: 'AdBreak', description: 'Ad break configuration parameters.' },
)

export type AdBreak = Static<typeof AdBreakSchema>

export const ListOfAdBreakSchema = Type.Array(AdBreakSchema, { ref: '__listOfAdBreak' })

export type ListOfAdBreak = Static<typeof ListOfAdBreakSchema>

export const ClipRangeSchema = Type.Object(
  {
    EndOffsetMillis: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The end offset of the clip range, in milliseconds, starting from the beginning of the VOD source associated with the program.',
      }),
    ]),
  },
  {
    ref: 'ClipRange',
    description: 'Clip range configuration for the VOD source associated with the program.',
  },
)

export type ClipRange = Static<typeof ClipRangeSchema>

export const CreateProgramResponseSchema = Type.Object(
  {
    AdBreaks: Type.Optional(
      Type.Intersect([
        ListOfAdBreakSchema,
        Type.Any({ description: 'The ad break configuration settings.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN to assign to the program.' }),
      ]),
    ),
    ChannelName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the channel for this program.' }),
      ]),
    ),
    ClipRange: Type.Optional(
      Type.Intersect([
        ClipRangeSchema,
        Type.Any({ description: 'The clip range configuration settings.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the program was created.' }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The duration of the live program in milliseconds.' }),
      ]),
    ),
    LiveSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the LiveSource for this Program.' }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to this program.' }),
      ]),
    ),
    ScheduledStartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The scheduled start time for this Program.' }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the source location for this program.' }),
      ]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name that's used to refer to a VOD source." }),
      ]),
    ),
  },
  { ref: 'CreateProgramResponse' },
)

export type CreateProgramResponse = Static<typeof CreateProgramResponseSchema>

export const RelativePositionSchema = Type.Union(
  [Type.Literal('BEFORE_PROGRAM'), Type.Literal('AFTER_PROGRAM')],
  { ref: 'RelativePosition' },
)

export type RelativePosition = Static<typeof RelativePositionSchema>

export const TransitionSchema = Type.Object(
  {
    DurationMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The duration of the live program in seconds.' }),
      ]),
    ),
    RelativePosition: Type.Intersect([
      RelativePositionSchema,
      Type.Any({
        description:
          'The position where this program will be inserted relative to the <code>RelativePosition</code>.',
      }),
    ]),
    RelativeProgram: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the program that this program will be inserted next to, as defined by <code>RelativePosition</code>.',
        }),
      ]),
    ),
    ScheduledStartTimeMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The date and time that the program is scheduled to start, in epoch milliseconds.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Defines when the program plays in the schedule. You can set the value to <code>ABSOLUTE</code> or <code>RELATIVE</code>.</p> <p> <code>ABSOLUTE</code> - The program plays at a specific wall clock time. This setting can only be used for channels using the <code>LINEAR</code> <code>PlaybackMode</code>.</p> <p>Note the following considerations when using <code>ABSOLUTE</code> transitions:</p> <p>If the preceding program in the schedule has a duration that extends past the wall clock time, MediaTailor truncates the preceding program on a common segment boundary.</p> <p>If there are gaps in playback, MediaTailor plays the <code>FillerSlate</code> you configured for your linear channel.</p> <p> <code>RELATIVE</code> - The program is inserted into the schedule either before or after a program that you specify via <code>RelativePosition</code>.</p>',
      }),
    ]),
  },
  { ref: 'Transition', description: 'Program transition configuration.' },
)

export type Transition = Static<typeof TransitionSchema>

export const AccessTypeSchema = Type.Union(
  [Type.Literal('S3_SIGV4'), Type.Literal('SECRETS_MANAGER_ACCESS_TOKEN')],
  { ref: 'AccessType' },
)

export type AccessType = Static<typeof AccessTypeSchema>

export const SecretsManagerAccessTokenConfigurationSchema = Type.Object(
  {
    HeaderName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the HTTP header used to supply the access token in requests to the source location.',
        }),
      ]),
    ),
    SecretArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that contains the access token.',
        }),
      ]),
    ),
    SecretStringKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS Secrets Manager <a href="https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_CreateSecret.html#SecretsManager-CreateSecret-request-SecretString.html">SecretString</a> key associated with the access token. MediaTailor uses the key to look up SecretString key and value pair containing the access token.',
        }),
      ]),
    ),
  },
  {
    ref: 'SecretsManagerAccessTokenConfiguration',
    description:
      'AWS Secrets Manager access token configuration parameters. For information about Secrets Manager access token authentication, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-access-configuration-access-token.html">Working with AWS Secrets Manager access token authentication</a>.',
  },
)

export type SecretsManagerAccessTokenConfiguration = Static<
  typeof SecretsManagerAccessTokenConfigurationSchema
>

export const AccessConfigurationSchema = Type.Object(
  {
    AccessType: Type.Optional(
      Type.Intersect([
        AccessTypeSchema,
        Type.Any({
          description:
            '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
        }),
      ]),
    ),
    SecretsManagerAccessTokenConfiguration: Type.Optional(
      Type.Intersect([
        SecretsManagerAccessTokenConfigurationSchema,
        Type.Any({ description: 'AWS Secrets Manager access token configuration parameters.' }),
      ]),
    ),
  },
  { ref: 'AccessConfiguration', description: 'Access configuration parameters.' },
)

export type AccessConfiguration = Static<typeof AccessConfigurationSchema>

export const DefaultSegmentDeliveryConfigurationSchema = Type.Object(
  {
    BaseUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultSegmentDeliveryConfiguration',
    description:
      "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
  },
)

export type DefaultSegmentDeliveryConfiguration = Static<
  typeof DefaultSegmentDeliveryConfigurationSchema
>

export const HttpConfigurationSchema = Type.Object(
  {
    BaseUrl: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
      }),
    ]),
  },
  { ref: 'HttpConfiguration', description: 'The HTTP configuration for the source location.' },
)

export type HttpConfiguration = Static<typeof HttpConfigurationSchema>

export const SegmentDeliveryConfigurationSchema = Type.Object(
  {
    BaseUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The base URL of the host or path of the segment delivery server that you're using to serve segments. This is typically a content delivery network (CDN). The URL can be absolute or relative. To use an absolute URL include the protocol, such as <code>https://example.com/some/path</code>. To use a relative URL specify the relative path, such as <code>/some/path*</code>.",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique identifier used to distinguish between multiple segment delivery configurations in a source location.',
        }),
      ]),
    ),
  },
  {
    ref: 'SegmentDeliveryConfiguration',
    description: 'The segment delivery configuration settings.',
  },
)

export type SegmentDeliveryConfiguration = Static<typeof SegmentDeliveryConfigurationSchema>

export const ListOfSegmentDeliveryConfigurationSchema = Type.Array(
  SegmentDeliveryConfigurationSchema,
  { ref: '__listOfSegmentDeliveryConfiguration' },
)

export type ListOfSegmentDeliveryConfiguration = Static<
  typeof ListOfSegmentDeliveryConfigurationSchema
>

export const CreateSourceLocationResponseSchema = Type.Object(
  {
    AccessConfiguration: Type.Optional(
      Type.Intersect([
        AccessConfigurationSchema,
        Type.Any({
          description:
            'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN to assign to the source location.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the source location was created.' }),
      ]),
    ),
    DefaultSegmentDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        DefaultSegmentDeliveryConfigurationSchema,
        Type.Any({
          description: 'The optional configuration for the server that serves segments.',
        }),
      ]),
    ),
    HttpConfiguration: Type.Optional(
      Type.Intersect([
        HttpConfigurationSchema,
        Type.Any({ description: "The source's HTTP package configurations." }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the source location was last modified.' }),
      ]),
    ),
    SegmentDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        ListOfSegmentDeliveryConfigurationSchema,
        Type.Any({
          description:
            'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
        }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the source location.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSourceLocationResponse' },
)

export type CreateSourceLocationResponse = Static<typeof CreateSourceLocationResponseSchema>

export const CreateVodSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN to assign to this VOD source.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the VOD source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Optional(
      Type.Intersect([
        HttpPackageConfigurationsSchema,
        Type.Any({
          description: 'A list of HTTP package configuration parameters for this VOD source.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the VOD source was last modified.' }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the source location for this VOD source.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the VOD source.' }),
      ]),
    ),
  },
  { ref: 'CreateVodSourceResponse' },
)

export type CreateVodSourceResponse = Static<typeof CreateVodSourceResponseSchema>

export const DeleteChannelResponseSchema = Type.Object({}, { ref: 'DeleteChannelResponse' })

export type DeleteChannelResponse = Static<typeof DeleteChannelResponseSchema>

export const DeleteChannelPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteChannelPolicyResponse' },
)

export type DeleteChannelPolicyResponse = Static<typeof DeleteChannelPolicyResponseSchema>

export const DeleteLiveSourceResponseSchema = Type.Object({}, { ref: 'DeleteLiveSourceResponse' })

export type DeleteLiveSourceResponse = Static<typeof DeleteLiveSourceResponseSchema>

export const DeletePlaybackConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeletePlaybackConfigurationResponse' },
)

export type DeletePlaybackConfigurationResponse = Static<
  typeof DeletePlaybackConfigurationResponseSchema
>

export const DeletePrefetchScheduleResponseSchema = Type.Object(
  {},
  { ref: 'DeletePrefetchScheduleResponse' },
)

export type DeletePrefetchScheduleResponse = Static<typeof DeletePrefetchScheduleResponseSchema>

export const DeleteProgramResponseSchema = Type.Object({}, { ref: 'DeleteProgramResponse' })

export type DeleteProgramResponse = Static<typeof DeleteProgramResponseSchema>

export const DeleteSourceLocationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSourceLocationResponse' },
)

export type DeleteSourceLocationResponse = Static<typeof DeleteSourceLocationResponseSchema>

export const DeleteVodSourceResponseSchema = Type.Object({}, { ref: 'DeleteVodSourceResponse' })

export type DeleteVodSourceResponse = Static<typeof DeleteVodSourceResponseSchema>

export const LogConfigurationForChannelSchema = Type.Object(
  {
    LogTypes: Type.Optional(
      Type.Intersect([LogTypesSchema, Type.Any({ description: 'The log types.' })]),
    ),
  },
  { ref: 'LogConfigurationForChannel', description: 'The log configuration for the channel.' },
)

export type LogConfigurationForChannel = Static<typeof LogConfigurationForChannelSchema>

export const DescribeChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    ChannelName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the channel.' })]),
    ),
    ChannelState: Type.Optional(
      Type.Intersect([
        ChannelStateSchema,
        Type.Any({ description: 'Indicates whether the channel is in a running state or not.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the channel was created.' }),
      ]),
    ),
    FillerSlate: Type.Optional(
      Type.Intersect([
        SlateSourceSchema,
        Type.Any({
          description:
            'Contains information about the slate used to fill gaps between programs in the schedule.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the channel was last modified.' }),
      ]),
    ),
    LogConfiguration: Type.Intersect([
      LogConfigurationForChannelSchema,
      Type.Any({ description: 'The log configuration for the channel.' }),
    ]),
    Outputs: Type.Optional(
      Type.Intersect([
        ResponseOutputsSchema,
        Type.Any({ description: "The channel's output properties." }),
      ]),
    ),
    PlaybackMode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The channel's playback mode." })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The channel's tier." })]),
    ),
  },
  { ref: 'DescribeChannelResponse' },
)

export type DescribeChannelResponse = Static<typeof DescribeChannelResponseSchema>

export const DescribeLiveSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the live source.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp that indicates when the live source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Optional(
      Type.Intersect([
        HttpPackageConfigurationsSchema,
        Type.Any({ description: 'The HTTP package configurations.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the live source was modified.',
        }),
      ]),
    ),
    LiveSourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the live source.' })]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source location associated with the live source.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLiveSourceResponse' },
)

export type DescribeLiveSourceResponse = Static<typeof DescribeLiveSourceResponseSchema>

export const Long2Schema = Type.Integer({ ref: 'Long' })

export type Long2 = Static<typeof Long2Schema>

export const DescribeProgramResponseSchema = Type.Object(
  {
    AdBreaks: Type.Optional(
      Type.Intersect([
        ListOfAdBreakSchema,
        Type.Any({ description: 'The ad break configuration settings.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the program.' })]),
    ),
    ChannelName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the channel that the program belongs to.' }),
      ]),
    ),
    ClipRange: Type.Optional(
      Type.Intersect([
        ClipRangeSchema,
        Type.Any({ description: 'The clip range configuration settings.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the program was created.' }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        Long2Schema,
        Type.Any({ description: 'The duration of the live program in milliseconds.' }),
      ]),
    ),
    LiveSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the LiveSource for this Program.' }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the program.' })]),
    ),
    ScheduledStartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description:
            'The date and time that the program is scheduled to start in ISO 8601 format and Coordinated Universal Time (UTC). For example, the value 2021-03-27T17:48:16.751Z represents March 27, 2021 at 17:48:16.751 UTC.',
        }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The source location name.' })]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name that's used to refer to a VOD source." }),
      ]),
    ),
  },
  { ref: 'DescribeProgramResponse' },
)

export type DescribeProgramResponse = Static<typeof DescribeProgramResponseSchema>

export const DescribeSourceLocationResponseSchema = Type.Object(
  {
    AccessConfiguration: Type.Optional(
      Type.Intersect([
        AccessConfigurationSchema,
        Type.Any({ description: 'The access configuration for the source location.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the source location.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the source location was created.',
        }),
      ]),
    ),
    DefaultSegmentDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        DefaultSegmentDeliveryConfigurationSchema,
        Type.Any({ description: 'The default segment delivery configuration settings.' }),
      ]),
    ),
    HttpConfiguration: Type.Optional(
      Type.Intersect([
        HttpConfigurationSchema,
        Type.Any({
          description: 'The HTTP package configuration settings for the source location.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the source location was last modified.',
        }),
      ]),
    ),
    SegmentDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        ListOfSegmentDeliveryConfigurationSchema,
        Type.Any({
          description:
            'A list of the segment delivery configurations associated with this resource.',
        }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the source location.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSourceLocationResponse' },
)

export type DescribeSourceLocationResponse = Static<typeof DescribeSourceLocationResponseSchema>

export const DescribeVodSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the VOD source.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp that indicates when the VOD source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Optional(
      Type.Intersect([
        HttpPackageConfigurationsSchema,
        Type.Any({ description: 'The HTTP package configurations.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The last modified time of the VOD source.' }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source location associated with the VOD source.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the VOD source.' })]),
    ),
  },
  { ref: 'DescribeVodSourceResponse' },
)

export type DescribeVodSourceResponse = Static<typeof DescribeVodSourceResponseSchema>

export const GetChannelPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM policy for the channel. IAM policies are used to control access to your channel.',
        }),
      ]),
    ),
  },
  { ref: 'GetChannelPolicyResponse' },
)

export type GetChannelPolicyResponse = Static<typeof GetChannelPolicyResponseSchema>

export const ScheduleAdBreakSchema = Type.Object(
  {
    ApproximateDurationSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The approximate duration of the ad break, in seconds.' }),
      ]),
    ),
    ApproximateStartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The approximate time that the ad will start playing.' }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the source location containing the VOD source used for the ad break.',
        }),
      ]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the VOD source used for the ad break.' }),
      ]),
    ),
  },
  { ref: 'ScheduleAdBreak', description: "The schedule's ad break properties." },
)

export type ScheduleAdBreak = Static<typeof ScheduleAdBreakSchema>

export const ListOfScheduleAdBreakSchema = Type.Array(ScheduleAdBreakSchema, {
  ref: '__listOfScheduleAdBreak',
})

export type ListOfScheduleAdBreak = Static<typeof ListOfScheduleAdBreakSchema>

export const ScheduleEntryTypeSchema = Type.Union(
  [Type.Literal('PROGRAM'), Type.Literal('FILLER_SLATE')],
  { ref: 'ScheduleEntryType' },
)

export type ScheduleEntryType = Static<typeof ScheduleEntryTypeSchema>

export const ScheduleEntrySchema = Type.Object(
  {
    ApproximateDurationSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The approximate duration of this program, in seconds.' }),
      ]),
    ),
    ApproximateStartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The approximate time that the program will start playing.' }),
      ]),
    ),
    Arn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the program.' })]),
    ChannelName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the channel that uses this schedule.' }),
    ]),
    LiveSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the live source used for the program.' }),
      ]),
    ),
    ProgramName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the program.' }),
    ]),
    ScheduleAdBreaks: Type.Optional(
      Type.Intersect([
        ListOfScheduleAdBreakSchema,
        Type.Any({ description: "The schedule's ad break properties." }),
      ]),
    ),
    ScheduleEntryType: Type.Optional(
      Type.Intersect([
        ScheduleEntryTypeSchema,
        Type.Any({ description: 'The type of schedule entry.' }),
      ]),
    ),
    SourceLocationName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the source location.' }),
    ]),
    VodSourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the VOD source.' })]),
    ),
  },
  { ref: 'ScheduleEntry', description: 'The properties for a schedule.' },
)

export type ScheduleEntry = Static<typeof ScheduleEntrySchema>

export const ListOfScheduleEntrySchema = Type.Array(ScheduleEntrySchema, {
  ref: '__listOfScheduleEntry',
})

export type ListOfScheduleEntry = Static<typeof ListOfScheduleEntrySchema>

export const GetChannelScheduleResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfScheduleEntrySchema,
        Type.Any({ description: 'A list of schedule entries for the channel.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetChannelScheduleResponse' },
)

export type GetChannelScheduleResponse = Static<typeof GetChannelScheduleResponseSchema>

export const ModeSchema = Type.Union([Type.Literal('OFF'), Type.Literal('BEHIND_LIVE_EDGE')], {
  ref: 'Mode',
})

export type Mode = Static<typeof ModeSchema>

export const AvailSuppressionSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        ModeSchema,
        Type.Any({
          description:
            "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
        }),
      ]),
    ),
  },
  {
    ref: 'AvailSuppression',
    description:
      'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
  },
)

export type AvailSuppression = Static<typeof AvailSuppressionSchema>

export const BumperSchema = Type.Object(
  {
    EndUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL for the end bumper asset.' }),
      ]),
    ),
    StartUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL for the start bumper asset.' }),
      ]),
    ),
  },
  {
    ref: 'Bumper',
    description:
      'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
  },
)

export type Bumper = Static<typeof BumperSchema>

export const CdnConfigurationSchema = Type.Object(
  {
    AdSegmentUrlPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
        }),
      ]),
    ),
    ContentSegmentUrlPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
        }),
      ]),
    ),
  },
  {
    ref: 'CdnConfiguration',
    description:
      'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
  },
)

export type CdnConfiguration = Static<typeof CdnConfigurationSchema>

export const ConfigurationAliasesResponseSchema = Type.Record(Type.String(), MapOfStringSchema, {
  ref: 'ConfigurationAliasesResponse',
  description: 'The predefined aliases for dynamic variables.',
})

export type ConfigurationAliasesResponse = Static<typeof ConfigurationAliasesResponseSchema>

export const OriginManifestTypeSchema = Type.Union(
  [Type.Literal('SINGLE_PERIOD'), Type.Literal('MULTI_PERIOD')],
  { ref: 'OriginManifestType' },
)

export type OriginManifestType = Static<typeof OriginManifestTypeSchema>

export const DashConfigurationSchema = Type.Object(
  {
    ManifestEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL generated by MediaTailor to initiate a playback session. The session uses server-side reporting. This setting is ignored in PUT operations.',
        }),
      ]),
    ),
    MpdLocation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
        }),
      ]),
    ),
    OriginManifestType: Type.Optional(
      Type.Intersect([
        OriginManifestTypeSchema,
        Type.Any({
          description:
            'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DashConfiguration', description: 'The configuration for DASH content.' },
)

export type DashConfiguration = Static<typeof DashConfigurationSchema>

export const HlsConfigurationSchema = Type.Object(
  {
    ManifestEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL that is used to initiate a playback session for devices that support Apple HLS. The session uses server-side reporting.',
        }),
      ]),
    ),
  },
  { ref: 'HlsConfiguration', description: 'The configuration for HLS content.' },
)

export type HlsConfiguration = Static<typeof HlsConfigurationSchema>

export const LivePreRollConfigurationSchema = Type.Object(
  {
    AdDecisionServerUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
        }),
      ]),
    ),
    MaxDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
        }),
      ]),
    ),
  },
  { ref: 'LivePreRollConfiguration', description: 'The configuration for pre-roll ad insertion.' },
)

export type LivePreRollConfiguration = Static<typeof LivePreRollConfigurationSchema>

export const LogConfigurationSchema = Type.Object(
  {
    PercentEnabled: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and <code>percentEnabled</code> is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
      }),
    ]),
  },
  {
    ref: 'LogConfiguration',
    description: 'Returns Amazon CloudWatch log settings for a playback configuration.',
  },
)

export type LogConfiguration = Static<typeof LogConfigurationSchema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AdMarkerPassthroughSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Enables ad marker passthrough for your configuration.' }),
      ]),
    ),
  },
  {
    ref: 'AdMarkerPassthrough',
    description:
      '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
  },
)

export type AdMarkerPassthrough = Static<typeof AdMarkerPassthroughSchema>

export const ManifestProcessingRulesSchema = Type.Object(
  {
    AdMarkerPassthrough: Type.Optional(
      Type.Intersect([
        AdMarkerPassthroughSchema,
        Type.Any({
          description:
            '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ManifestProcessingRules',
    description:
      'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
  },
)

export type ManifestProcessingRules = Static<typeof ManifestProcessingRulesSchema>

export const IntegerMin1Schema = Type.Integer({ ref: '__integerMin1', minimum: 1 })

export type IntegerMin1 = Static<typeof IntegerMin1Schema>

export const GetPlaybackConfigurationResponseSchema = Type.Object(
  {
    AdDecisionServerUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
        }),
      ]),
    ),
    AvailSuppression: Type.Optional(
      Type.Intersect([
        AvailSuppressionSchema,
        Type.Any({
          description:
            'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        }),
      ]),
    ),
    Bumper: Type.Optional(
      Type.Intersect([
        BumperSchema,
        Type.Any({
          description:
            'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        }),
      ]),
    ),
    CdnConfiguration: Type.Optional(
      Type.Intersect([
        CdnConfigurationSchema,
        Type.Any({
          description:
            'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        }),
      ]),
    ),
    ConfigurationAliases: Type.Optional(
      Type.Intersect([
        ConfigurationAliasesResponseSchema,
        Type.Any({
          description:
            'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
        }),
      ]),
    ),
    DashConfiguration: Type.Optional(
      Type.Intersect([
        DashConfigurationSchema,
        Type.Any({ description: 'The configuration for DASH content.' }),
      ]),
    ),
    HlsConfiguration: Type.Optional(
      Type.Intersect([
        HlsConfigurationSchema,
        Type.Any({ description: 'The configuration for HLS content.' }),
      ]),
    ),
    LivePreRollConfiguration: Type.Optional(
      Type.Intersect([
        LivePreRollConfigurationSchema,
        Type.Any({ description: 'The configuration for pre-roll ad insertion.' }),
      ]),
    ),
    LogConfiguration: Type.Optional(
      Type.Intersect([
        LogConfigurationSchema,
        Type.Any({
          description: 'The Amazon CloudWatch log settings for a playback configuration.',
        }),
      ]),
    ),
    ManifestProcessingRules: Type.Optional(
      Type.Intersect([
        ManifestProcessingRulesSchema,
        Type.Any({
          description:
            'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the playback configuration.' }),
      ]),
    ),
    PersonalizationThresholdSeconds: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        }),
      ]),
    ),
    PlaybackConfigurationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the playback configuration.' }),
      ]),
    ),
    PlaybackEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor. This session will use server-side reporting.',
        }),
      ]),
    ),
    SessionInitializationEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL that the player uses to initialize a session that uses client-side reporting.',
        }),
      ]),
    ),
    SlateAdUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    TranscodeProfileName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        }),
      ]),
    ),
    VideoContentSourceUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        }),
      ]),
    ),
  },
  { ref: 'GetPlaybackConfigurationResponse' },
)

export type GetPlaybackConfigurationResponse = Static<typeof GetPlaybackConfigurationResponseSchema>

export const GetPrefetchScheduleResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the prefetch schedule.' }),
      ]),
    ),
    Consumption: Type.Optional(
      Type.Intersect([
        PrefetchConsumptionSchema,
        Type.Any({
          description:
            'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
        }),
      ]),
    ),
    PlaybackConfigurationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the playback configuration to create the prefetch schedule for.',
        }),
      ]),
    ),
    Retrieval: Type.Optional(
      Type.Intersect([
        PrefetchRetrievalSchema,
        Type.Any({
          description:
            'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
        }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
        }),
      ]),
    ),
  },
  { ref: 'GetPrefetchScheduleResponse' },
)

export type GetPrefetchScheduleResponse = Static<typeof GetPrefetchScheduleResponseSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const AlertSchema = Type.Object(
  {
    AlertCode: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The code for the alert. For example, <code>NOT_PROCESSED</code>.' }),
    ]),
    AlertMessage: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'If an alert is generated for a resource, an explanation of the reason for the alert.',
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampUnixSchema,
      Type.Any({ description: 'The timestamp when the alert was last modified.' }),
    ]),
    RelatedResourceArns: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'The Amazon Resource Names (ARNs) related to this alert.' }),
    ]),
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
  },
  { ref: 'Alert', description: 'Alert configuration parameters.' },
)

export type Alert = Static<typeof AlertSchema>

export const ListOfAlertSchema = Type.Array(AlertSchema, { ref: '__listOfAlert' })

export type ListOfAlert = Static<typeof ListOfAlertSchema>

export const ListAlertsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfAlertSchema,
        Type.Any({ description: 'A list of alerts that are associated with this resource.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAlertsResponse' },
)

export type ListAlertsResponse = Static<typeof ListAlertsResponseSchema>

export const ChannelSchema = Type.Object(
  {
    Arn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ChannelName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the channel.' }),
    ]),
    ChannelState: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Returns the state whether the channel is running or not.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the channel was created.' }),
      ]),
    ),
    FillerSlate: Type.Optional(
      Type.Intersect([
        SlateSourceSchema,
        Type.Any({
          description:
            "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the channel was last modified.' }),
      ]),
    ),
    LogConfiguration: Type.Intersect([
      LogConfigurationForChannelSchema,
      Type.Any({ description: 'The log configuration.' }),
    ]),
    Outputs: Type.Intersect([
      ResponseOutputsSchema,
      Type.Any({ description: "The channel's output properties." }),
    ]),
    PlaybackMode: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    Tier: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The tier for this channel. STANDARD tier channels can contain live programs.',
      }),
    ]),
  },
  {
    ref: 'Channel',
    description:
      'The configuration parameters for a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const ListOfChannelSchema = Type.Array(ChannelSchema, { ref: '__listOfChannel' })

export type ListOfChannel = Static<typeof ListOfChannelSchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfChannelSchema,
        Type.Any({ description: 'A list of channels that are associated with this account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListChannelsResponse' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const LiveSourceSchema = Type.Object(
  {
    Arn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN for the live source.' })]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp that indicates when the live source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Intersect([
      HttpPackageConfigurationsSchema,
      Type.Any({ description: 'The HTTP package configurations for the live source.' }),
    ]),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the live source was last modified.',
        }),
      ]),
    ),
    LiveSourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The name that's used to refer to a live source." }),
    ]),
    SourceLocationName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the source location.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'LiveSource', description: 'Live source configuration parameters.' },
)

export type LiveSource = Static<typeof LiveSourceSchema>

export const ListOfLiveSourceSchema = Type.Array(LiveSourceSchema, { ref: '__listOfLiveSource' })

export type ListOfLiveSource = Static<typeof ListOfLiveSourceSchema>

export const ListLiveSourcesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfLiveSourceSchema,
        Type.Any({ description: 'Lists the live sources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListLiveSourcesResponse' },
)

export type ListLiveSourcesResponse = Static<typeof ListLiveSourcesResponseSchema>

export const PlaybackConfigurationSchema = Type.Object(
  {
    AdDecisionServerUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
        }),
      ]),
    ),
    AvailSuppression: Type.Optional(
      Type.Intersect([
        AvailSuppressionSchema,
        Type.Any({
          description:
            'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        }),
      ]),
    ),
    Bumper: Type.Optional(
      Type.Intersect([
        BumperSchema,
        Type.Any({
          description:
            'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        }),
      ]),
    ),
    CdnConfiguration: Type.Optional(
      Type.Intersect([
        CdnConfigurationSchema,
        Type.Any({
          description:
            'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        }),
      ]),
    ),
    ConfigurationAliases: Type.Optional(
      Type.Intersect([
        ConfigurationAliasesResponseSchema,
        Type.Any({
          description:
            'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
        }),
      ]),
    ),
    DashConfiguration: Type.Optional(
      Type.Intersect([
        DashConfigurationSchema,
        Type.Any({ description: 'The configuration for a DASH source.' }),
      ]),
    ),
    HlsConfiguration: Type.Optional(
      Type.Intersect([
        HlsConfigurationSchema,
        Type.Any({ description: 'The configuration for HLS content.' }),
      ]),
    ),
    LivePreRollConfiguration: Type.Optional(
      Type.Intersect([
        LivePreRollConfigurationSchema,
        Type.Any({ description: 'The configuration for pre-roll ad insertion.' }),
      ]),
    ),
    LogConfiguration: Type.Optional(
      Type.Intersect([
        LogConfigurationSchema,
        Type.Any({
          description: 'The Amazon CloudWatch log settings for a playback configuration.',
        }),
      ]),
    ),
    ManifestProcessingRules: Type.Optional(
      Type.Intersect([
        ManifestProcessingRulesSchema,
        Type.Any({
          description:
            'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the playback configuration.' }),
      ]),
    ),
    PersonalizationThresholdSeconds: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        }),
      ]),
    ),
    PlaybackConfigurationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the playback configuration.' }),
      ]),
    ),
    PlaybackEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL that the player accesses to get a manifest from AWS Elemental MediaTailor.',
        }),
      ]),
    ),
    SessionInitializationEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL that the player uses to initialize a session that uses client-side reporting.',
        }),
      ]),
    ),
    SlateAdUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL for a video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID playback configurations. For VPAID, the slate is required because MediaTailor provides it in the slots designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    TranscodeProfileName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        }),
      ]),
    ),
    VideoContentSourceUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'PlaybackConfiguration',
    description:
      'A playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
  },
)

export type PlaybackConfiguration = Static<typeof PlaybackConfigurationSchema>

export const ListOfPlaybackConfigurationSchema = Type.Array(PlaybackConfigurationSchema, {
  ref: '__listOfPlaybackConfiguration',
})

export type ListOfPlaybackConfiguration = Static<typeof ListOfPlaybackConfigurationSchema>

export const ListPlaybackConfigurationsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfPlaybackConfigurationSchema,
        Type.Any({
          description:
            'Array of playback configurations. This might be all the available configurations or a subset, depending on the settings that you provide and the total number of configurations stored.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the GET list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPlaybackConfigurationsResponse' },
)

export type ListPlaybackConfigurationsResponse = Static<
  typeof ListPlaybackConfigurationsResponseSchema
>

export const PrefetchScheduleSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the prefetch schedule.' }),
    ]),
    Consumption: Type.Intersect([
      PrefetchConsumptionSchema,
      Type.Any({
        description:
          'Consumption settings determine how, and when, MediaTailor places the prefetched ads into ad breaks. Ad consumption occurs within a span of time that you define, called a <i>consumption window</i>. You can designate which ad breaks that MediaTailor fills with prefetch ads by setting avail matching criteria.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the prefetch schedule. The name must be unique among all prefetch schedules that are associated with the specified playback configuration.',
      }),
    ]),
    PlaybackConfigurationName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the playback configuration to create the prefetch schedule for.',
      }),
    ]),
    Retrieval: Type.Intersect([
      PrefetchRetrievalSchema,
      Type.Any({
        description:
          'A complex type that contains settings for prefetch retrieval from the ad decision server (ADS).',
      }),
    ]),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional stream identifier that you can specify in order to prefetch for multiple streams that use the same playback configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'PrefetchSchedule',
    description:
      'A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
  },
)

export type PrefetchSchedule = Static<typeof PrefetchScheduleSchema>

export const ListOfPrefetchScheduleSchema = Type.Array(PrefetchScheduleSchema, {
  ref: '__listOfPrefetchSchedule',
})

export type ListOfPrefetchSchedule = Static<typeof ListOfPrefetchScheduleSchema>

export const ListPrefetchSchedulesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfPrefetchScheduleSchema,
        Type.Any({
          description:
            "Lists the prefetch schedules. An empty <code>Items</code> list doesn't mean there aren't more items to fetch, just that that page was empty.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPrefetchSchedulesResponse' },
)

export type ListPrefetchSchedulesResponse = Static<typeof ListPrefetchSchedulesResponseSchema>

export const SourceLocationSchema = Type.Object(
  {
    AccessConfiguration: Type.Optional(
      Type.Intersect([
        AccessConfigurationSchema,
        Type.Any({ description: 'The access configuration for the source location.' }),
      ]),
    ),
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ARN of the SourceLocation.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the source location was created.',
        }),
      ]),
    ),
    DefaultSegmentDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        DefaultSegmentDeliveryConfigurationSchema,
        Type.Any({ description: 'The default segment delivery configuration.' }),
      ]),
    ),
    HttpConfiguration: Type.Intersect([
      HttpConfigurationSchema,
      Type.Any({ description: 'The HTTP configuration for the source location.' }),
    ]),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the source location was last modified.',
        }),
      ]),
    ),
    SegmentDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        ListOfSegmentDeliveryConfigurationSchema,
        Type.Any({ description: 'The segment delivery configurations for the source location.' }),
      ]),
    ),
    SourceLocationName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the source location.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceLocation',
    description:
      'A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
  },
)

export type SourceLocation = Static<typeof SourceLocationSchema>

export const ListOfSourceLocationSchema = Type.Array(SourceLocationSchema, {
  ref: '__listOfSourceLocation',
})

export type ListOfSourceLocation = Static<typeof ListOfSourceLocationSchema>

export const ListSourceLocationsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfSourceLocationSchema,
        Type.Any({ description: 'A list of source locations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSourceLocationsResponse' },
)

export type ListSourceLocationsResponse = Static<typeof ListSourceLocationsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const VodSourceSchema = Type.Object(
  {
    Arn: Type.Intersect([StringSchema, Type.Any({ description: 'The ARN for the VOD source.' })]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp that indicates when the VOD source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Intersect([
      HttpPackageConfigurationsSchema,
      Type.Any({ description: 'The HTTP package configurations for the VOD source.' }),
    ]),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the VOD source was last modified.',
        }),
      ]),
    ),
    SourceLocationName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the source location that the VOD source is associated with.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags assigned to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    VodSourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the VOD source.' }),
    ]),
  },
  { ref: 'VodSource', description: 'VOD source configuration parameters.' },
)

export type VodSource = Static<typeof VodSourceSchema>

export const ListOfVodSourceSchema = Type.Array(VodSourceSchema, { ref: '__listOfVodSource' })

export type ListOfVodSource = Static<typeof ListOfVodSourceSchema>

export const ListVodSourcesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([ListOfVodSourceSchema, Type.Any({ description: 'Lists the VOD sources.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token returned by the list request when results exceed the maximum allowed. Use the token to fetch the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListVodSourcesResponse' },
)

export type ListVodSourcesResponse = Static<typeof ListVodSourcesResponseSchema>

export const PutChannelPolicyResponseSchema = Type.Object({}, { ref: 'PutChannelPolicyResponse' })

export type PutChannelPolicyResponse = Static<typeof PutChannelPolicyResponseSchema>

export const PutPlaybackConfigurationResponseSchema = Type.Object(
  {
    AdDecisionServerUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
        }),
      ]),
    ),
    AvailSuppression: Type.Optional(
      Type.Intersect([
        AvailSuppressionSchema,
        Type.Any({
          description:
            'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        }),
      ]),
    ),
    Bumper: Type.Optional(
      Type.Intersect([
        BumperSchema,
        Type.Any({
          description:
            'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        }),
      ]),
    ),
    CdnConfiguration: Type.Optional(
      Type.Intersect([
        CdnConfigurationSchema,
        Type.Any({
          description:
            'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        }),
      ]),
    ),
    ConfigurationAliases: Type.Optional(
      Type.Intersect([
        ConfigurationAliasesResponseSchema,
        Type.Any({
          description:
            'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
        }),
      ]),
    ),
    DashConfiguration: Type.Optional(
      Type.Intersect([
        DashConfigurationSchema,
        Type.Any({ description: 'The configuration for DASH content.' }),
      ]),
    ),
    HlsConfiguration: Type.Optional(
      Type.Intersect([
        HlsConfigurationSchema,
        Type.Any({ description: 'The configuration for HLS content.' }),
      ]),
    ),
    LivePreRollConfiguration: Type.Optional(
      Type.Intersect([
        LivePreRollConfigurationSchema,
        Type.Any({ description: 'The configuration for pre-roll ad insertion.' }),
      ]),
    ),
    LogConfiguration: Type.Optional(
      Type.Intersect([
        LogConfigurationSchema,
        Type.Any({
          description: 'The Amazon CloudWatch log settings for a playback configuration.',
        }),
      ]),
    ),
    ManifestProcessingRules: Type.Optional(
      Type.Intersect([
        ManifestProcessingRulesSchema,
        Type.Any({
          description:
            'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the playback configuration.' }),
      ]),
    ),
    PersonalizationThresholdSeconds: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        }),
      ]),
    ),
    PlaybackConfigurationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) associated with the playback configuration.',
        }),
      ]),
    ),
    PlaybackEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The playback endpoint prefix associated with the playback configuration.',
        }),
      ]),
    ),
    SessionInitializationEndpointPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The session initialization endpoint prefix associated with the playback configuration.',
        }),
      ]),
    ),
    SlateAdUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    TranscodeProfileName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        }),
      ]),
    ),
    VideoContentSourceUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        }),
      ]),
    ),
  },
  { ref: 'PutPlaybackConfigurationResponse' },
)

export type PutPlaybackConfigurationResponse = Static<typeof PutPlaybackConfigurationResponseSchema>

export const StartChannelResponseSchema = Type.Object({}, { ref: 'StartChannelResponse' })

export type StartChannelResponse = Static<typeof StartChannelResponseSchema>

export const StopChannelResponseSchema = Type.Object({}, { ref: 'StopChannelResponse' })

export type StopChannelResponse = Static<typeof StopChannelResponseSchema>

export const UpdateChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) associated with the channel.' }),
      ]),
    ),
    ChannelName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the channel.' })]),
    ),
    ChannelState: Type.Optional(
      Type.Intersect([
        ChannelStateSchema,
        Type.Any({ description: 'Returns the state whether the channel is running or not.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp of when the channel was created.' }),
      ]),
    ),
    FillerSlate: Type.Optional(
      Type.Intersect([
        SlateSourceSchema,
        Type.Any({
          description:
            "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the channel was last modified.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        ResponseOutputsSchema,
        Type.Any({ description: "The channel's output properties." }),
      ]),
    ),
    PlaybackMode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of playback mode for this channel.</p> <p> <code>LINEAR</code> - Programs play back-to-back only once.</p> <p> <code>LOOP</code> - Programs play back-to-back in an endless loop. When the last program in the schedule plays, playback loops back to the first program in the schedule.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The tier associated with this Channel.' }),
      ]),
    ),
  },
  { ref: 'UpdateChannelResponse' },
)

export type UpdateChannelResponse = Static<typeof UpdateChannelResponseSchema>

export const UpdateLiveSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) associated with this live source.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp that indicates when the live source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Optional(
      Type.Intersect([
        HttpPackageConfigurationsSchema,
        Type.Any({
          description: 'A list of HTTP package configurations for the live source on this account.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the live source was last modified.',
        }),
      ]),
    ),
    LiveSourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the live source.' })]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source location associated with the live source.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLiveSourceResponse' },
)

export type UpdateLiveSourceResponse = Static<typeof UpdateLiveSourceResponseSchema>

export const UpdateProgramResponseSchema = Type.Object(
  {
    AdBreaks: Type.Optional(
      Type.Intersect([
        ListOfAdBreakSchema,
        Type.Any({ description: 'The ad break configuration settings.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN to assign to the program.' }),
      ]),
    ),
    ChannelName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the channel for this program.' }),
      ]),
    ),
    ClipRange: Type.Optional(
      Type.Intersect([
        ClipRangeSchema,
        Type.Any({ description: 'The clip range configuration settings.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The time the program was created.' }),
      ]),
    ),
    DurationMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The duration of the live program in milliseconds.' }),
      ]),
    ),
    LiveSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the LiveSource for this Program.' }),
      ]),
    ),
    ProgramName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to this program.' }),
      ]),
    ),
    ScheduledStartTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The scheduled start time for this Program.' }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name to assign to the source location for this program.' }),
      ]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name that's used to refer to a VOD source." }),
      ]),
    ),
  },
  { ref: 'UpdateProgramResponse' },
)

export type UpdateProgramResponse = Static<typeof UpdateProgramResponseSchema>

export const UpdateProgramTransitionSchema = Type.Object(
  {
    DurationMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The duration of the live program in seconds.' }),
      ]),
    ),
    ScheduledStartTimeMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The date and time that the program is scheduled to start, in epoch milliseconds.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateProgramTransition', description: 'Program transition configuration.' },
)

export type UpdateProgramTransition = Static<typeof UpdateProgramTransitionSchema>

export const UpdateSourceLocationResponseSchema = Type.Object(
  {
    AccessConfiguration: Type.Optional(
      Type.Intersect([
        AccessConfigurationSchema,
        Type.Any({
          description:
            'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) associated with the source location.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the source location was created.',
        }),
      ]),
    ),
    DefaultSegmentDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        DefaultSegmentDeliveryConfigurationSchema,
        Type.Any({
          description: 'The optional configuration for the host server that serves segments.',
        }),
      ]),
    ),
    HttpConfiguration: Type.Optional(
      Type.Intersect([
        HttpConfigurationSchema,
        Type.Any({ description: 'The HTTP configuration for the source location.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the source location was last modified.',
        }),
      ]),
    ),
    SegmentDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        ListOfSegmentDeliveryConfigurationSchema,
        Type.Any({
          description:
            'The segment delivery configurations for the source location. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
        }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the source location.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSourceLocationResponse' },
)

export type UpdateSourceLocationResponse = Static<typeof UpdateSourceLocationResponseSchema>

export const UpdateVodSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) associated with the VOD source.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({ description: 'The timestamp that indicates when the VOD source was created.' }),
      ]),
    ),
    HttpPackageConfigurations: Type.Optional(
      Type.Intersect([
        HttpPackageConfigurationsSchema,
        Type.Any({
          description: 'A list of HTTP package configurations for the VOD source on this account.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampUnixSchema,
        Type.Any({
          description: 'The timestamp that indicates when the VOD source was last modified.',
        }),
      ]),
    ),
    SourceLocationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the source location associated with the VOD source.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    VodSourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the VOD source.' })]),
    ),
  },
  { ref: 'UpdateVodSourceResponse' },
)

export type UpdateVodSourceResponse = Static<typeof UpdateVodSourceResponseSchema>

export const ConfigurationAliasesRequestSchema = Type.Record(Type.String(), MapOfStringSchema, {
  ref: 'ConfigurationAliasesRequest',
  description: 'The predefined aliases for dynamic variables.',
})

export type ConfigurationAliasesRequest = Static<typeof ConfigurationAliasesRequestSchema>

export const ConfigureLogsForChannelRequestSchema = Type.Object(
  {
    ChannelName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the channel.' }),
    ]),
    LogTypes: Type.Intersect([
      LogTypesSchema,
      Type.Any({ description: 'The types of logs to collect.' }),
    ]),
  },
  { ref: 'ConfigureLogsForChannelRequest' },
)

export type ConfigureLogsForChannelRequest = Static<typeof ConfigureLogsForChannelRequestSchema>

export const ConfigureLogsForPlaybackConfigurationRequestSchema = Type.Object(
  {
    PercentEnabled: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
      }),
    ]),
    PlaybackConfigurationName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the playback configuration.' }),
    ]),
  },
  {
    ref: 'ConfigureLogsForPlaybackConfigurationRequest',
    description: 'Configures Amazon CloudWatch log settings for a playback configuration.',
  },
)

export type ConfigureLogsForPlaybackConfigurationRequest = Static<
  typeof ConfigureLogsForPlaybackConfigurationRequestSchema
>

export const RequestOutputsSchema = Type.Array(RequestOutputItemSchema, {
  ref: 'RequestOutputs',
  description: 'An object that represents an object in the CreateChannel request.',
})

export type RequestOutputs = Static<typeof RequestOutputsSchema>

export const PlaybackModeSchema = Type.Union([Type.Literal('LOOP'), Type.Literal('LINEAR')], {
  ref: 'PlaybackMode',
})

export type PlaybackMode = Static<typeof PlaybackModeSchema>

export const TierSchema = Type.Union([Type.Literal('BASIC'), Type.Literal('STANDARD')], {
  ref: 'Tier',
})

export type Tier = Static<typeof TierSchema>

export const CreateChannelRequestSchema = Type.Object(
  {
    FillerSlate: Type.Optional(
      Type.Intersect([
        SlateSourceSchema,
        Type.Any({
          description:
            "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
        }),
      ]),
    ),
    Outputs: Type.Intersect([
      RequestOutputsSchema,
      Type.Any({ description: "The channel's output properties." }),
    ]),
    PlaybackMode: Type.Intersect([
      PlaybackModeSchema,
      Type.Any({
        description:
          '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([TierSchema, Type.Any({ description: 'The tier of the channel.' })]),
    ),
  },
  { ref: 'CreateChannelRequest' },
)

export type CreateChannelRequest = Static<typeof CreateChannelRequestSchema>

export const CreateLiveSourceRequestSchema = Type.Object(
  {
    HttpPackageConfigurations: Type.Intersect([
      HttpPackageConfigurationsSchema,
      Type.Any({
        description: 'A list of HTTP package configuration parameters for this live source.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLiveSourceRequest' },
)

export type CreateLiveSourceRequest = Static<typeof CreateLiveSourceRequestSchema>

export const CreatePrefetchScheduleRequestSchema = Type.Object(
  {
    Consumption: Type.Intersect([
      PrefetchConsumptionSchema,
      Type.Any({
        description:
          "The configuration settings for MediaTailor's <i>consumption</i> of the prefetched ads from the ad decision server. Each consumption configuration contains an end time and an optional start time that define the <i>consumption window</i>. Prefetch schedules automatically expire no earlier than seven days after the end time.",
      }),
    ]),
    Retrieval: Type.Intersect([
      PrefetchRetrievalSchema,
      Type.Any({
        description:
          'The configuration settings for retrieval of prefetched ads from the ad decision server. Only one set of prefetched ads will be retrieved and subsequently consumed for each ad break.',
      }),
    ]),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePrefetchScheduleRequest' },
)

export type CreatePrefetchScheduleRequest = Static<typeof CreatePrefetchScheduleRequestSchema>

export const ScheduleConfigurationSchema = Type.Object(
  {
    ClipRange: Type.Optional(
      Type.Intersect([
        ClipRangeSchema,
        Type.Any({ description: 'Program clip range configuration.' }),
      ]),
    ),
    Transition: Type.Intersect([
      TransitionSchema,
      Type.Any({ description: 'Program transition configurations.' }),
    ]),
  },
  {
    ref: 'ScheduleConfiguration',
    description:
      'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
  },
)

export type ScheduleConfiguration = Static<typeof ScheduleConfigurationSchema>

export const CreateProgramRequestSchema = Type.Object(
  {
    AdBreaks: Type.Optional(
      Type.Intersect([
        ListOfAdBreakSchema,
        Type.Any({ description: 'The ad break configuration settings.' }),
      ]),
    ),
    LiveSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the LiveSource for this Program.' }),
      ]),
    ),
    ScheduleConfiguration: Type.Intersect([
      ScheduleConfigurationSchema,
      Type.Any({ description: 'The schedule configuration settings.' }),
    ]),
    SourceLocationName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the source location.' }),
    ]),
    VodSourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The name that's used to refer to a VOD source." }),
      ]),
    ),
  },
  { ref: 'CreateProgramRequest' },
)

export type CreateProgramRequest = Static<typeof CreateProgramRequestSchema>

export const CreateSourceLocationRequestSchema = Type.Object(
  {
    AccessConfiguration: Type.Optional(
      Type.Intersect([
        AccessConfigurationSchema,
        Type.Any({
          description:
            'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        }),
      ]),
    ),
    DefaultSegmentDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        DefaultSegmentDeliveryConfigurationSchema,
        Type.Any({
          description: 'The optional configuration for the server that serves segments.',
        }),
      ]),
    ),
    HttpConfiguration: Type.Intersect([
      HttpConfigurationSchema,
      Type.Any({ description: "The source's HTTP package configurations." }),
    ]),
    SegmentDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        ListOfSegmentDeliveryConfigurationSchema,
        Type.Any({
          description:
            'A list of the segment delivery configurations associated with this resource.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSourceLocationRequest' },
)

export type CreateSourceLocationRequest = Static<typeof CreateSourceLocationRequestSchema>

export const CreateVodSourceRequestSchema = Type.Object(
  {
    HttpPackageConfigurations: Type.Intersect([
      HttpPackageConfigurationsSchema,
      Type.Any({
        description: 'A list of HTTP package configuration parameters for this VOD source.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVodSourceRequest' },
)

export type CreateVodSourceRequest = Static<typeof CreateVodSourceRequestSchema>

export const DashConfigurationForPutSchema = Type.Object(
  {
    MpdLocation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
        }),
      ]),
    ),
    OriginManifestType: Type.Optional(
      Type.Intersect([
        OriginManifestTypeSchema,
        Type.Any({
          description:
            'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DashConfigurationForPut', description: 'The configuration for DASH PUT operations.' },
)

export type DashConfigurationForPut = Static<typeof DashConfigurationForPutSchema>

export const DeleteChannelPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteChannelPolicyRequest' },
)

export type DeleteChannelPolicyRequest = Static<typeof DeleteChannelPolicyRequestSchema>

export const DeleteChannelRequestSchema = Type.Object({}, { ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = Static<typeof DeleteChannelRequestSchema>

export const DeleteLiveSourceRequestSchema = Type.Object({}, { ref: 'DeleteLiveSourceRequest' })

export type DeleteLiveSourceRequest = Static<typeof DeleteLiveSourceRequestSchema>

export const DeletePlaybackConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeletePlaybackConfigurationRequest' },
)

export type DeletePlaybackConfigurationRequest = Static<
  typeof DeletePlaybackConfigurationRequestSchema
>

export const DeletePrefetchScheduleRequestSchema = Type.Object(
  {},
  { ref: 'DeletePrefetchScheduleRequest' },
)

export type DeletePrefetchScheduleRequest = Static<typeof DeletePrefetchScheduleRequestSchema>

export const DeleteProgramRequestSchema = Type.Object({}, { ref: 'DeleteProgramRequest' })

export type DeleteProgramRequest = Static<typeof DeleteProgramRequestSchema>

export const DeleteSourceLocationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteSourceLocationRequest' },
)

export type DeleteSourceLocationRequest = Static<typeof DeleteSourceLocationRequestSchema>

export const DeleteVodSourceRequestSchema = Type.Object({}, { ref: 'DeleteVodSourceRequest' })

export type DeleteVodSourceRequest = Static<typeof DeleteVodSourceRequestSchema>

export const DescribeChannelRequestSchema = Type.Object({}, { ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = Static<typeof DescribeChannelRequestSchema>

export const DescribeLiveSourceRequestSchema = Type.Object({}, { ref: 'DescribeLiveSourceRequest' })

export type DescribeLiveSourceRequest = Static<typeof DescribeLiveSourceRequestSchema>

export const DescribeProgramRequestSchema = Type.Object({}, { ref: 'DescribeProgramRequest' })

export type DescribeProgramRequest = Static<typeof DescribeProgramRequestSchema>

export const DescribeSourceLocationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeSourceLocationRequest' },
)

export type DescribeSourceLocationRequest = Static<typeof DescribeSourceLocationRequestSchema>

export const DescribeVodSourceRequestSchema = Type.Object({}, { ref: 'DescribeVodSourceRequest' })

export type DescribeVodSourceRequest = Static<typeof DescribeVodSourceRequestSchema>

export const GetChannelPolicyRequestSchema = Type.Object({}, { ref: 'GetChannelPolicyRequest' })

export type GetChannelPolicyRequest = Static<typeof GetChannelPolicyRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetChannelScheduleRequestSchema = Type.Object({}, { ref: 'GetChannelScheduleRequest' })

export type GetChannelScheduleRequest = Static<typeof GetChannelScheduleRequestSchema>

export const GetPlaybackConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetPlaybackConfigurationRequest' },
)

export type GetPlaybackConfigurationRequest = Static<typeof GetPlaybackConfigurationRequestSchema>

export const GetPrefetchScheduleRequestSchema = Type.Object(
  {},
  { ref: 'GetPrefetchScheduleRequest' },
)

export type GetPrefetchScheduleRequest = Static<typeof GetPrefetchScheduleRequestSchema>

export const ListAlertsRequestSchema = Type.Object({}, { ref: 'ListAlertsRequest' })

export type ListAlertsRequest = Static<typeof ListAlertsRequestSchema>

export const ListChannelsRequestSchema = Type.Object({}, { ref: 'ListChannelsRequest' })

export type ListChannelsRequest = Static<typeof ListChannelsRequestSchema>

export const ListLiveSourcesRequestSchema = Type.Object({}, { ref: 'ListLiveSourcesRequest' })

export type ListLiveSourcesRequest = Static<typeof ListLiveSourcesRequestSchema>

export const ListPlaybackConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListPlaybackConfigurationsRequest' },
)

export type ListPlaybackConfigurationsRequest = Static<
  typeof ListPlaybackConfigurationsRequestSchema
>

export const IntegerMin1Max100Schema = Type.Integer({
  ref: '__integerMin1Max100',
  minimum: 1,
  maximum: 100,
})

export type IntegerMin1Max100 = Static<typeof IntegerMin1Max100Schema>

export const ListPrefetchSchedulesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerMin1Max100Schema,
        Type.Any({
          description:
            'The maximum number of prefetch schedules that you want MediaTailor to return in response to the current request. If there are more than <code>MaxResults</code> prefetch schedules, use the value of <code>NextToken</code> in the response to get the next page of results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>(Optional) If the playback configuration has more than <code>MaxResults</code> prefetch schedules, use <code>NextToken</code> to get the second and subsequent pages of results.</p> <p> For the first <code>ListPrefetchSchedulesRequest</code> request, omit this value.</p> <p> For the second and subsequent requests, get the value of <code>NextToken</code> from the previous response and specify that value for <code>NextToken</code> in the request.</p> <p> If the previous response didn't include a <code>NextToken</code> element, there are no more prefetch schedules to get.</p>",
        }),
      ]),
    ),
    StreamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
        }),
      ]),
    ),
  },
  { ref: 'ListPrefetchSchedulesRequest' },
)

export type ListPrefetchSchedulesRequest = Static<typeof ListPrefetchSchedulesRequestSchema>

export const ListSourceLocationsRequestSchema = Type.Object(
  {},
  { ref: 'ListSourceLocationsRequest' },
)

export type ListSourceLocationsRequest = Static<typeof ListSourceLocationsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListVodSourcesRequestSchema = Type.Object({}, { ref: 'ListVodSourcesRequest' })

export type ListVodSourcesRequest = Static<typeof ListVodSourcesRequestSchema>

export const PutChannelPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Adds an IAM role that determines the permissions of your channel.',
      }),
    ]),
  },
  { ref: 'PutChannelPolicyRequest' },
)

export type PutChannelPolicyRequest = Static<typeof PutChannelPolicyRequestSchema>

export const PutPlaybackConfigurationRequestSchema = Type.Object(
  {
    AdDecisionServerUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
        }),
      ]),
    ),
    AvailSuppression: Type.Optional(
      Type.Intersect([
        AvailSuppressionSchema,
        Type.Any({
          description:
            'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
        }),
      ]),
    ),
    Bumper: Type.Optional(
      Type.Intersect([
        BumperSchema,
        Type.Any({
          description:
            'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
        }),
      ]),
    ),
    CdnConfiguration: Type.Optional(
      Type.Intersect([
        CdnConfigurationSchema,
        Type.Any({
          description:
            'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
        }),
      ]),
    ),
    ConfigurationAliases: Type.Optional(
      Type.Intersect([
        ConfigurationAliasesRequestSchema,
        Type.Any({
          description:
            'The player parameters and aliases used as dynamic variables during session initialization. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables-domain.html">Domain Variables</a>.',
        }),
      ]),
    ),
    DashConfiguration: Type.Optional(
      Type.Intersect([
        DashConfigurationForPutSchema,
        Type.Any({ description: 'The configuration for DASH content.' }),
      ]),
    ),
    LivePreRollConfiguration: Type.Optional(
      Type.Intersect([
        LivePreRollConfigurationSchema,
        Type.Any({ description: 'The configuration for pre-roll ad insertion.' }),
      ]),
    ),
    ManifestProcessingRules: Type.Optional(
      Type.Intersect([
        ManifestProcessingRulesSchema,
        Type.Any({
          description:
            'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier for the playback configuration.' }),
    ]),
    PersonalizationThresholdSeconds: Type.Optional(
      Type.Intersect([
        IntegerMin1Schema,
        Type.Any({
          description:
            'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
        }),
      ]),
    ),
    SlateAdUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({
          description:
            'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
        }),
      ]),
    ),
    TranscodeProfileName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
        }),
      ]),
    ),
    VideoContentSourceUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
        }),
      ]),
    ),
  },
  { ref: 'PutPlaybackConfigurationRequest' },
)

export type PutPlaybackConfigurationRequest = Static<typeof PutPlaybackConfigurationRequestSchema>

export const StartChannelRequestSchema = Type.Object({}, { ref: 'StartChannelRequest' })

export type StartChannelRequest = Static<typeof StartChannelRequestSchema>

export const StopChannelRequestSchema = Type.Object({}, { ref: 'StopChannelRequest' })

export type StopChannelRequest = Static<typeof StopChannelRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = Type.Object(
  {
    FillerSlate: Type.Optional(
      Type.Intersect([
        SlateSourceSchema,
        Type.Any({
          description:
            "The slate used to fill gaps between programs in the schedule. You must configure filler slate if your channel uses the <code>LINEAR</code> <code>PlaybackMode</code>. MediaTailor doesn't support filler slate for channels using the <code>LOOP</code> <code>PlaybackMode</code>.",
        }),
      ]),
    ),
    Outputs: Type.Intersect([
      RequestOutputsSchema,
      Type.Any({ description: "The channel's output properties." }),
    ]),
  },
  { ref: 'UpdateChannelRequest' },
)

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

export const UpdateLiveSourceRequestSchema = Type.Object(
  {
    HttpPackageConfigurations: Type.Intersect([
      HttpPackageConfigurationsSchema,
      Type.Any({
        description: 'A list of HTTP package configurations for the live source on this account.',
      }),
    ]),
  },
  { ref: 'UpdateLiveSourceRequest' },
)

export type UpdateLiveSourceRequest = Static<typeof UpdateLiveSourceRequestSchema>

export const UpdateProgramScheduleConfigurationSchema = Type.Object(
  {
    ClipRange: Type.Optional(
      Type.Intersect([
        ClipRangeSchema,
        Type.Any({ description: 'Program clip range configuration.' }),
      ]),
    ),
    Transition: Type.Optional(
      Type.Intersect([
        UpdateProgramTransitionSchema,
        Type.Any({ description: 'Program transition configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateProgramScheduleConfiguration', description: 'Schedule configuration parameters.' },
)

export type UpdateProgramScheduleConfiguration = Static<
  typeof UpdateProgramScheduleConfigurationSchema
>

export const UpdateProgramRequestSchema = Type.Object(
  {
    AdBreaks: Type.Optional(
      Type.Intersect([
        ListOfAdBreakSchema,
        Type.Any({ description: 'The ad break configuration settings.' }),
      ]),
    ),
    ScheduleConfiguration: Type.Intersect([
      UpdateProgramScheduleConfigurationSchema,
      Type.Any({ description: 'The schedule configuration settings.' }),
    ]),
  },
  { ref: 'UpdateProgramRequest' },
)

export type UpdateProgramRequest = Static<typeof UpdateProgramRequestSchema>

export const UpdateSourceLocationRequestSchema = Type.Object(
  {
    AccessConfiguration: Type.Optional(
      Type.Intersect([
        AccessConfigurationSchema,
        Type.Any({
          description:
            'Access configuration parameters. Configures the type of authentication used to access content from your source location.',
        }),
      ]),
    ),
    DefaultSegmentDeliveryConfiguration: Type.Optional(
      Type.Intersect([
        DefaultSegmentDeliveryConfigurationSchema,
        Type.Any({
          description: 'The optional configuration for the host server that serves segments.',
        }),
      ]),
    ),
    HttpConfiguration: Type.Intersect([
      HttpConfigurationSchema,
      Type.Any({ description: 'The HTTP configuration for the source location.' }),
    ]),
    SegmentDeliveryConfigurations: Type.Optional(
      Type.Intersect([
        ListOfSegmentDeliveryConfigurationSchema,
        Type.Any({
          description:
            'A list of the segment delivery configurations associated with this resource.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSourceLocationRequest' },
)

export type UpdateSourceLocationRequest = Static<typeof UpdateSourceLocationRequestSchema>

export const UpdateVodSourceRequestSchema = Type.Object(
  {
    HttpPackageConfigurations: Type.Intersect([
      HttpPackageConfigurationsSchema,
      Type.Any({
        description: 'A list of HTTP package configurations for the VOD source on this account.',
      }),
    ]),
  },
  { ref: 'UpdateVodSourceRequest' },
)

export type UpdateVodSourceRequest = Static<typeof UpdateVodSourceRequestSchema>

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
