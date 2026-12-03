import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringSchema = type('string').configure({ ref: '__string' })

export type String = typeof StringSchema.infer

export const EgressAccessLogsSchema = type({
  'LogGroupName?': type(StringSchema).and(
    type('unknown').describe('Customize the log group name.'),
  ),
})
  .describe('Configure egress access logging.')
  .configure({ ref: 'EgressAccessLogs' })

export type EgressAccessLogs = typeof EgressAccessLogsSchema.infer

export const IngestEndpointSchema = type({
  'Id?': type(StringSchema).and(
    type('unknown').describe('The system generated unique identifier for the IngestEndpoint'),
  ),
  'Password?': type(StringSchema).and(
    type('unknown').describe('The system generated password for ingest authentication.'),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('The ingest URL to which the source stream should be sent.'),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe('The system generated username for ingest authentication.'),
  ),
})
  .describe('An endpoint for ingesting source content for a Channel.')
  .configure({ ref: 'IngestEndpoint' })

export type IngestEndpoint = typeof IngestEndpointSchema.infer

export const ListOfIngestEndpointSchema = type(IngestEndpointSchema)
  .array()
  .configure({ ref: '__listOfIngestEndpoint' })

export type ListOfIngestEndpoint = typeof ListOfIngestEndpointSchema.infer

export const HlsIngestSchema = type({
  'IngestEndpoints?': type(ListOfIngestEndpointSchema).and(
    type('unknown').describe('A list of endpoints to which the source stream should be sent.'),
  ),
})
  .describe('An HTTP Live Streaming (HLS) ingest resource configuration.')
  .configure({ ref: 'HlsIngest' })

export type HlsIngest = typeof HlsIngestSchema.infer

export const IngressAccessLogsSchema = type({
  'LogGroupName?': type(StringSchema).and(
    type('unknown').describe('Customize the log group name.'),
  ),
})
  .describe('Configure ingress access logging.')
  .configure({ ref: 'IngressAccessLogs' })

export type IngressAccessLogs = typeof IngressAccessLogsSchema.infer

export const TagsSchema = type({ '[string]': StringSchema })
  .describe('A collection of tags associated with a resource')
  .configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const ConfigureLogsResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the Channel.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the Channel was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'HlsIngest?': type(HlsIngestSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the Channel.')),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
  'Tags?': type(TagsSchema).and('unknown'),
}).configure({ ref: 'ConfigureLogsResponse' })

export type ConfigureLogsResponse = typeof ConfigureLogsResponseSchema.infer

export const UnprocessableEntityExceptionSchema = type('unknown').configure({
  ref: 'UnprocessableEntityException',
})

export type UnprocessableEntityException = typeof UnprocessableEntityExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServerErrorException',
})

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown').configure({ ref: 'ForbiddenException' })

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown').configure({ ref: 'NotFoundException' })

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const CreateChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the Channel.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the Channel was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'HlsIngest?': type(HlsIngestSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the Channel.')),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
  'Tags?': type(TagsSchema).and('unknown'),
}).configure({ ref: 'CreateChannelResponse' })

export type CreateChannelResponse = typeof CreateChannelResponseSchema.infer

export const S3DestinationSchema = type({
  BucketName: type(StringSchema).and(
    type('unknown').describe(
      'The name of an S3 bucket within which harvested content will be exported\n',
    ),
  ),
  ManifestKey: type(StringSchema).and(
    type('unknown').describe(
      'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
    ),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe('The IAM role used to write to the specified S3 bucket\n'),
  ),
})
  .describe('Configuration parameters for where in an S3 bucket to place the harvested content\n')
  .configure({ ref: 'S3Destination' })

export type S3Destination = typeof S3DestinationSchema.infer

export const StatusSchema = type("'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'").configure({
  ref: 'Status',
})

export type Status = typeof StatusSchema.infer

export const CreateHarvestJobResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the HarvestJob.\n'),
  ),
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Channel that the HarvestJob will harvest from.\n'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the HarvestJob was submitted.\n'),
  ),
  'EndTime?': type(StringSchema).and(
    type('unknown').describe('The end of the time-window which will be harvested.\n'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
    ),
  ),
  'OriginEndpointId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
    ),
  ),
  'S3Destination?': type(S3DestinationSchema).and('unknown'),
  'StartTime?': type(StringSchema).and(
    type('unknown').describe('The start of the time-window which will be harvested.\n'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
    ),
  ),
}).configure({ ref: 'CreateHarvestJobResponse' })

export type CreateHarvestJobResponse = typeof CreateHarvestJobResponseSchema.infer

export const AuthorizationSchema = type({
  CdnIdentifierSecret: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
    ),
  ),
  SecretsRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
    ),
  ),
})
  .describe('CDN Authorization credentials')
  .configure({ ref: 'Authorization' })

export type Authorization = typeof AuthorizationSchema.infer

export const CmafEncryptionMethodSchema = type("'SAMPLE_AES' | 'AES_CTR'")
  .describe('The encryption method to use.')
  .configure({ ref: 'CmafEncryptionMethod' })

export type CmafEncryptionMethod = typeof CmafEncryptionMethodSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: '__integer' })

export type Integer = typeof IntegerSchema.infer

export const PresetSpeke20AudioSchema = type(
  "'PRESET-AUDIO-1' | 'PRESET-AUDIO-2' | 'PRESET-AUDIO-3' | 'SHARED' | 'UNENCRYPTED'",
).configure({ ref: 'PresetSpeke20Audio' })

export type PresetSpeke20Audio = typeof PresetSpeke20AudioSchema.infer

export const PresetSpeke20VideoSchema = type(
  "'PRESET-VIDEO-1' | 'PRESET-VIDEO-2' | 'PRESET-VIDEO-3' | 'PRESET-VIDEO-4' | 'PRESET-VIDEO-5' | 'PRESET-VIDEO-6' | 'PRESET-VIDEO-7' | 'PRESET-VIDEO-8' | 'SHARED' | 'UNENCRYPTED'",
).configure({ ref: 'PresetSpeke20Video' })

export type PresetSpeke20Video = typeof PresetSpeke20VideoSchema.infer

export const EncryptionContractConfigurationSchema = type({
  PresetSpeke20Audio: type(PresetSpeke20AudioSchema).and(
    type('unknown').describe('A collection of audio encryption presets.'),
  ),
  PresetSpeke20Video: type(PresetSpeke20VideoSchema).and(
    type('unknown').describe('A collection of video encryption presets.'),
  ),
})
  .describe(
    'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH or CMAF endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  )
  .configure({ ref: 'EncryptionContractConfiguration' })

export type EncryptionContractConfiguration = typeof EncryptionContractConfigurationSchema.infer

export const ListOfStringSchema = type(StringSchema).array().configure({ ref: '__listOf__string' })

export type ListOfString = typeof ListOfStringSchema.infer

export const SpekeKeyProviderSchema = type({
  'CertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) of a Certificate Manager certificate\nthat MediaPackage will use for enforcing secure end-to-end data\ntransfer with the key provider service.\n',
    ),
  ),
  'EncryptionContractConfiguration?': type(EncryptionContractConfigurationSchema).and('unknown'),
  ResourceId: type(StringSchema).and(
    type('unknown').describe('The resource ID to include in key requests.'),
  ),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) of an IAM role that AWS Elemental\nMediaPackage will assume when accessing the key provider service.\n',
    ),
  ),
  SystemIds: type(ListOfStringSchema).and(
    type('unknown').describe('The system IDs to include in key requests.'),
  ),
  Url: type(StringSchema).and(
    type('unknown').describe('The URL of the external key provider service.'),
  ),
})
  .describe(
    'A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.',
  )
  .configure({ ref: 'SpekeKeyProvider' })

export type SpekeKeyProvider = typeof SpekeKeyProviderSchema.infer

export const CmafEncryptionSchema = type({
  'ConstantInitializationVector?': type(StringSchema).and(
    type('unknown').describe(
      "An optional 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting blocks. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).",
    ),
  ),
  'EncryptionMethod?': type(CmafEncryptionMethodSchema).and('unknown'),
  'KeyRotationIntervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe('Time (in seconds) between each encryption key rotation.'),
  ),
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
})
  .describe('A Common Media Application Format (CMAF) encryption configuration.')
  .configure({ ref: 'CmafEncryption' })

export type CmafEncryption = typeof CmafEncryptionSchema.infer

export const AdMarkersSchema = type(
  "'NONE' | 'SCTE35_ENHANCED' | 'PASSTHROUGH' | 'DATERANGE'",
).configure({ ref: 'AdMarkers' })

export type AdMarkers = typeof AdMarkersSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: '__boolean' })

export type Boolean = typeof BooleanSchema.infer

export const PlaylistTypeSchema = type("'NONE' | 'EVENT' | 'VOD'").configure({
  ref: 'PlaylistType',
})

export type PlaylistType = typeof PlaylistTypeSchema.infer

export const AdTriggersElementSchema = type(
  "'SPLICE_INSERT' | 'BREAK' | 'PROVIDER_ADVERTISEMENT' | 'DISTRIBUTOR_ADVERTISEMENT' | 'PROVIDER_PLACEMENT_OPPORTUNITY' | 'DISTRIBUTOR_PLACEMENT_OPPORTUNITY' | 'PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY' | 'DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY'",
).configure({ ref: '__AdTriggersElement' })

export type AdTriggersElement = typeof AdTriggersElementSchema.infer

export const AdTriggersSchema = type(AdTriggersElementSchema)
  .array()
  .describe(
    'A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no\nad markers are output.  Specify multiple items to create ad markers for all of the included\nmessage types.\n',
  )
  .configure({ ref: 'AdTriggers' })

export type AdTriggers = typeof AdTriggersSchema.infer

export const AdsOnDeliveryRestrictionsSchema = type(
  "'NONE' | 'RESTRICTED' | 'UNRESTRICTED' | 'BOTH'",
)
  .describe(
    'This setting allows the delivery restriction flags on SCTE-35 segmentation descriptors to\ndetermine whether a message signals an ad.  Choosing "NONE" means no SCTE-35 messages become\nads.  Choosing "RESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that\ncontain delivery restrictions will be treated as ads.  Choosing "UNRESTRICTED" means SCTE-35\nmessages of the types specified in AdTriggers that do not contain delivery restrictions will\nbe treated as ads.  Choosing "BOTH" means all SCTE-35 messages of the types specified in\nAdTriggers will be treated as ads.  Note that Splice Insert messages do not have these flags\nand are always treated as ads if specified in AdTriggers.\n',
  )
  .configure({ ref: 'AdsOnDeliveryRestrictions' })

export type AdsOnDeliveryRestrictions = typeof AdsOnDeliveryRestrictionsSchema.infer

export const HlsManifestSchema = type({
  'AdMarkers?': type(AdMarkersSchema).and(
    type('unknown').describe(
      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
    ),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
    ),
  ),
  'IncludeIframeOnlyStream?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, an I-Frame only stream will be included in the output.',
    ),
  ),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe(
      'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
    ),
  ),
  'PlaylistType?': type(PlaylistTypeSchema).and(
    type('unknown').describe(
      'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
    ),
  ),
  'PlaylistWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe('Time window (in seconds) contained in each parent manifest.'),
  ),
  'ProgramDateTimeIntervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('The URL of the packaged OriginEndpoint for consumption.'),
  ),
  'AdTriggers?': type(AdTriggersSchema).and('unknown'),
  'AdsOnDeliveryRestrictions?': type(AdsOnDeliveryRestrictionsSchema).and('unknown'),
})
  .describe('A HTTP Live Streaming (HLS) manifest configuration.')
  .configure({ ref: 'HlsManifest' })

export type HlsManifest = typeof HlsManifestSchema.infer

export const ListOfHlsManifestSchema = type(HlsManifestSchema)
  .array()
  .configure({ ref: '__listOfHlsManifest' })

export type ListOfHlsManifest = typeof ListOfHlsManifestSchema.infer

export const StreamOrderSchema = type(
  "'ORIGINAL' | 'VIDEO_BITRATE_ASCENDING' | 'VIDEO_BITRATE_DESCENDING'",
).configure({ ref: 'StreamOrder' })

export type StreamOrder = typeof StreamOrderSchema.infer

export const StreamSelectionSchema = type({
  'MaxVideoBitsPerSecond?': type(IntegerSchema).and(
    type('unknown').describe('The maximum video bitrate (bps) to include in output.'),
  ),
  'MinVideoBitsPerSecond?': type(IntegerSchema).and(
    type('unknown').describe('The minimum video bitrate (bps) to include in output.'),
  ),
  'StreamOrder?': type(StreamOrderSchema).and(
    type('unknown').describe('A directive that determines the order of streams in the output.'),
  ),
})
  .describe('A StreamSelection configuration.')
  .configure({ ref: 'StreamSelection' })

export type StreamSelection = typeof StreamSelectionSchema.infer

export const CmafPackageSchema = type({
  'Encryption?': type(CmafEncryptionSchema).and('unknown'),
  'HlsManifests?': type(ListOfHlsManifestSchema).and(
    type('unknown').describe('A list of HLS manifest configurations'),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
    ),
  ),
  'SegmentPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
    ),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
})
  .describe('A Common Media Application Format (CMAF) packaging configuration.')
  .configure({ ref: 'CmafPackage' })

export type CmafPackage = typeof CmafPackageSchema.infer

export const DashEncryptionSchema = type({
  'KeyRotationIntervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe('Time (in seconds) between each encryption key rotation.'),
  ),
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
})
  .describe('A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.')
  .configure({ ref: 'DashEncryption' })

export type DashEncryption = typeof DashEncryptionSchema.infer

export const ManifestLayoutSchema = type("'FULL' | 'COMPACT'").configure({ ref: 'ManifestLayout' })

export type ManifestLayout = typeof ManifestLayoutSchema.infer

export const PeriodTriggersElementSchema = type("'ADS'").configure({
  ref: '__PeriodTriggersElement',
})

export type PeriodTriggersElement = typeof PeriodTriggersElementSchema.infer

export const ListOfPeriodTriggersElementSchema = type(PeriodTriggersElementSchema)
  .array()
  .configure({ ref: '__listOf__PeriodTriggersElement' })

export type ListOfPeriodTriggersElement = typeof ListOfPeriodTriggersElementSchema.infer

export const ProfileSchema = type(
  "'NONE' | 'HBBTV_1_5' | 'HYBRIDCAST' | 'DVB_DASH_2014'",
).configure({ ref: 'Profile' })

export type Profile = typeof ProfileSchema.infer

export const SegmentTemplateFormatSchema = type(
  "'NUMBER_WITH_TIMELINE' | 'TIME_WITH_TIMELINE' | 'NUMBER_WITH_DURATION'",
).configure({ ref: 'SegmentTemplateFormat' })

export type SegmentTemplateFormat = typeof SegmentTemplateFormatSchema.infer

export const UtcTimingSchema = type("'NONE' | 'HTTP-HEAD' | 'HTTP-ISO' | 'HTTP-XSDATE'").configure({
  ref: 'UtcTiming',
})

export type UtcTiming = typeof UtcTimingSchema.infer

export const DashPackageSchema = type({
  'AdTriggers?': type(AdTriggersSchema).and('unknown'),
  'AdsOnDeliveryRestrictions?': type(AdsOnDeliveryRestrictionsSchema).and('unknown'),
  'Encryption?': type(DashEncryptionSchema).and('unknown'),
  'IncludeIframeOnlyStream?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, an I-Frame only stream will be included in the output.',
    ),
  ),
  'ManifestLayout?': type(ManifestLayoutSchema).and(
    type('unknown').describe(
      'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
    ),
  ),
  'ManifestWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe('Time window (in seconds) contained in each manifest.'),
  ),
  'MinBufferTimeSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
    ),
  ),
  'MinUpdatePeriodSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
    ),
  ),
  'PeriodTriggers?': type(ListOfPeriodTriggersElementSchema).and(
    type('unknown').describe(
      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
    ),
  ),
  'Profile?': type(ProfileSchema).and(
    type('unknown').describe(
      'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
    ),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
    ),
  ),
  'SegmentTemplateFormat?': type(SegmentTemplateFormatSchema).and(
    type('unknown').describe(
      'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
    ),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
  'SuggestedPresentationDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe('Duration (in seconds) to delay live content before presentation.'),
  ),
  'UtcTiming?': type(UtcTimingSchema).and(
    type('unknown').describe(
      'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
    ),
  ),
  'UtcTimingUri?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
    ),
  ),
})
  .describe('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.')
  .configure({ ref: 'DashPackage' })

export type DashPackage = typeof DashPackageSchema.infer

export const EncryptionMethodSchema = type("'AES_128' | 'SAMPLE_AES'").configure({
  ref: 'EncryptionMethod',
})

export type EncryptionMethod = typeof EncryptionMethodSchema.infer

export const HlsEncryptionSchema = type({
  'ConstantInitializationVector?': type(StringSchema).and(
    type('unknown').describe(
      'A constant initialization vector for encryption (optional).\nWhen not specified the initialization vector will be periodically rotated.\n',
    ),
  ),
  'EncryptionMethod?': type(EncryptionMethodSchema).and(
    type('unknown').describe('The encryption method to use.'),
  ),
  'KeyRotationIntervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe('Interval (in seconds) between each encryption key rotation.'),
  ),
  'RepeatExtXKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, the EXT-X-KEY tag will be repeated in output manifests.',
    ),
  ),
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
})
  .describe('An HTTP Live Streaming (HLS) encryption configuration.')
  .configure({ ref: 'HlsEncryption' })

export type HlsEncryption = typeof HlsEncryptionSchema.infer

export const HlsPackageSchema = type({
  'AdMarkers?': type(AdMarkersSchema).and(
    type('unknown').describe(
      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
    ),
  ),
  'AdTriggers?': type(AdTriggersSchema).and('unknown'),
  'AdsOnDeliveryRestrictions?': type(AdsOnDeliveryRestrictionsSchema).and('unknown'),
  'Encryption?': type(HlsEncryptionSchema).and('unknown'),
  'IncludeDvbSubtitles?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
    ),
  ),
  'IncludeIframeOnlyStream?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, an I-Frame only stream will be included in the output.',
    ),
  ),
  'PlaylistType?': type(PlaylistTypeSchema).and(
    type('unknown').describe(
      'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
    ),
  ),
  'PlaylistWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe('Time window (in seconds) contained in each parent manifest.'),
  ),
  'ProgramDateTimeIntervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
    ),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
    ),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
  'UseAudioRenditionGroup?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, audio streams will be placed in rendition groups in the output.',
    ),
  ),
})
  .describe('An HTTP Live Streaming (HLS) packaging configuration.')
  .configure({ ref: 'HlsPackage' })

export type HlsPackage = typeof HlsPackageSchema.infer

export const MssEncryptionSchema = type({
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
})
  .describe('A Microsoft Smooth Streaming (MSS) encryption configuration.')
  .configure({ ref: 'MssEncryption' })

export type MssEncryption = typeof MssEncryptionSchema.infer

export const MssPackageSchema = type({
  'Encryption?': type(MssEncryptionSchema).and('unknown'),
  'ManifestWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe('The time window (in seconds) contained in each manifest.'),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe('The duration (in seconds) of each segment.'),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
})
  .describe('A Microsoft Smooth Streaming (MSS) packaging configuration.')
  .configure({ ref: 'MssPackage' })

export type MssPackage = typeof MssPackageSchema.infer

export const OriginationSchema = type("'ALLOW' | 'DENY'").configure({ ref: 'Origination' })

export type Origination = typeof OriginationSchema.infer

export const CreateOriginEndpointResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
  ),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Channel the OriginEndpoint is associated with.'),
  ),
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the OriginEndpoint was created.'),
  ),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the OriginEndpoint.'),
  ),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the OriginEndpoint.')),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe('A short string appended to the end of the OriginEndpoint URL.'),
  ),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe(
      'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
    ),
  ),
  'StartoverWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
  'TimeDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('The URL of the packaged OriginEndpoint for consumption.'),
  ),
  'Whitelist?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
    ),
  ),
}).configure({ ref: 'CreateOriginEndpointResponse' })

export type CreateOriginEndpointResponse = typeof CreateOriginEndpointResponseSchema.infer

export const HlsManifestCreateOrUpdateParametersSchema = type({
  'AdMarkers?': type(AdMarkersSchema).and(
    type('unknown').describe(
      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
    ),
  ),
  'AdTriggers?': type(AdTriggersSchema).and('unknown'),
  'AdsOnDeliveryRestrictions?': type(AdsOnDeliveryRestrictionsSchema).and('unknown'),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
    ),
  ),
  'IncludeIframeOnlyStream?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, an I-Frame only stream will be included in the output.',
    ),
  ),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe(
      'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
    ),
  ),
  'PlaylistType?': type(PlaylistTypeSchema).and(
    type('unknown').describe(
      'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
    ),
  ),
  'PlaylistWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe('Time window (in seconds) contained in each parent manifest.'),
  ),
  'ProgramDateTimeIntervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
    ),
  ),
})
  .describe('A HTTP Live Streaming (HLS) manifest configuration.')
  .configure({ ref: 'HlsManifestCreateOrUpdateParameters' })

export type HlsManifestCreateOrUpdateParameters =
  typeof HlsManifestCreateOrUpdateParametersSchema.infer

export const ListOfHlsManifestCreateOrUpdateParametersSchema = type(
  HlsManifestCreateOrUpdateParametersSchema,
)
  .array()
  .configure({ ref: '__listOfHlsManifestCreateOrUpdateParameters' })

export type ListOfHlsManifestCreateOrUpdateParameters =
  typeof ListOfHlsManifestCreateOrUpdateParametersSchema.infer

export const DeleteChannelResponseSchema = type({}).configure({ ref: 'DeleteChannelResponse' })

export type DeleteChannelResponse = typeof DeleteChannelResponseSchema.infer

export const DeleteOriginEndpointResponseSchema = type({}).configure({
  ref: 'DeleteOriginEndpointResponse',
})

export type DeleteOriginEndpointResponse = typeof DeleteOriginEndpointResponseSchema.infer

export const DescribeChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the Channel.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the Channel was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'HlsIngest?': type(HlsIngestSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the Channel.')),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
  'Tags?': type(TagsSchema).and('unknown'),
}).configure({ ref: 'DescribeChannelResponse' })

export type DescribeChannelResponse = typeof DescribeChannelResponseSchema.infer

export const DescribeHarvestJobResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the HarvestJob.\n'),
  ),
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Channel that the HarvestJob will harvest from.\n'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the HarvestJob was submitted.\n'),
  ),
  'EndTime?': type(StringSchema).and(
    type('unknown').describe('The end of the time-window which will be harvested.\n'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
    ),
  ),
  'OriginEndpointId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
    ),
  ),
  'S3Destination?': type(S3DestinationSchema).and('unknown'),
  'StartTime?': type(StringSchema).and(
    type('unknown').describe('The start of the time-window which will be harvested.\n'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
    ),
  ),
}).configure({ ref: 'DescribeHarvestJobResponse' })

export type DescribeHarvestJobResponse = typeof DescribeHarvestJobResponseSchema.infer

export const DescribeOriginEndpointResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
  ),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Channel the OriginEndpoint is associated with.'),
  ),
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the OriginEndpoint was created.'),
  ),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the OriginEndpoint.'),
  ),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the OriginEndpoint.')),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe('A short string appended to the end of the OriginEndpoint URL.'),
  ),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe(
      'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
    ),
  ),
  'StartoverWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
  'TimeDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('The URL of the packaged OriginEndpoint for consumption.'),
  ),
  'Whitelist?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
    ),
  ),
}).configure({ ref: 'DescribeOriginEndpointResponse' })

export type DescribeOriginEndpointResponse = typeof DescribeOriginEndpointResponseSchema.infer

export const ChannelSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the Channel.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the Channel was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'HlsIngest?': type(HlsIngestSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the Channel.')),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
  'Tags?': type(TagsSchema).and('unknown'),
})
  .describe('A Channel resource configuration.')
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const ListOfChannelSchema = type(ChannelSchema).array().configure({ ref: '__listOfChannel' })

export type ListOfChannel = typeof ListOfChannelSchema.infer

export const ListChannelsResponseSchema = type({
  'Channels?': type(ListOfChannelSchema).and(
    type('unknown').describe('A list of Channel records.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that can be used to resume pagination from the end of the collection.',
    ),
  ),
}).configure({ ref: 'ListChannelsResponse' })

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const HarvestJobSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the HarvestJob.\n'),
  ),
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Channel that the HarvestJob will harvest from.\n'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the HarvestJob was submitted.\n'),
  ),
  'EndTime?': type(StringSchema).and(
    type('unknown').describe('The end of the time-window which will be harvested.\n'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
    ),
  ),
  'OriginEndpointId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
    ),
  ),
  'S3Destination?': type(S3DestinationSchema).and('unknown'),
  'StartTime?': type(StringSchema).and(
    type('unknown').describe('The start of the time-window which will be harvested.\n'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
    ),
  ),
})
  .describe('A HarvestJob resource configuration')
  .configure({ ref: 'HarvestJob' })

export type HarvestJob = typeof HarvestJobSchema.infer

export const ListOfHarvestJobSchema = type(HarvestJobSchema)
  .array()
  .configure({ ref: '__listOfHarvestJob' })

export type ListOfHarvestJob = typeof ListOfHarvestJobSchema.infer

export const ListHarvestJobsResponseSchema = type({
  'HarvestJobs?': type(ListOfHarvestJobSchema).and(
    type('unknown').describe('A list of HarvestJob records.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that can be used to resume pagination from the end of the collection.',
    ),
  ),
}).configure({ ref: 'ListHarvestJobsResponse' })

export type ListHarvestJobsResponse = typeof ListHarvestJobsResponseSchema.infer

export const OriginEndpointSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
  ),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Channel the OriginEndpoint is associated with.'),
  ),
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the OriginEndpoint was created.'),
  ),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the OriginEndpoint.'),
  ),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the OriginEndpoint.')),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe('A short string appended to the end of the OriginEndpoint URL.'),
  ),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe(
      'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
    ),
  ),
  'StartoverWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
  'TimeDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('The URL of the packaged OriginEndpoint for consumption.'),
  ),
  'Whitelist?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
    ),
  ),
})
  .describe('An OriginEndpoint resource configuration.')
  .configure({ ref: 'OriginEndpoint' })

export type OriginEndpoint = typeof OriginEndpointSchema.infer

export const ListOfOriginEndpointSchema = type(OriginEndpointSchema)
  .array()
  .configure({ ref: '__listOfOriginEndpoint' })

export type ListOfOriginEndpoint = typeof ListOfOriginEndpointSchema.infer

export const ListOriginEndpointsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that can be used to resume pagination from the end of the collection.',
    ),
  ),
  'OriginEndpoints?': type(ListOfOriginEndpointSchema).and(
    type('unknown').describe('A list of OriginEndpoint records.'),
  ),
}).configure({ ref: 'ListOriginEndpointsResponse' })

export type ListOriginEndpointsResponse = typeof ListOriginEndpointsResponseSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema }).configure({
  ref: '__mapOf__string',
})

export type MapOfString = typeof MapOfStringSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and('unknown'),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const RotateChannelCredentialsResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the Channel.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the Channel was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'HlsIngest?': type(HlsIngestSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the Channel.')),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
  'Tags?': type(TagsSchema).and('unknown'),
}).configure({ ref: 'RotateChannelCredentialsResponse' })

export type RotateChannelCredentialsResponse = typeof RotateChannelCredentialsResponseSchema.infer

export const RotateIngestEndpointCredentialsResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the Channel.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the Channel was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'HlsIngest?': type(HlsIngestSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the Channel.')),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
  'Tags?': type(TagsSchema).and('unknown'),
}).configure({ ref: 'RotateIngestEndpointCredentialsResponse' })

export type RotateIngestEndpointCredentialsResponse =
  typeof RotateIngestEndpointCredentialsResponseSchema.infer

export const UpdateChannelResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the Channel.'),
  ),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the Channel was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'HlsIngest?': type(HlsIngestSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the Channel.')),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
  'Tags?': type(TagsSchema).and('unknown'),
}).configure({ ref: 'UpdateChannelResponse' })

export type UpdateChannelResponse = typeof UpdateChannelResponseSchema.infer

export const UpdateOriginEndpointResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
  ),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'ChannelId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Channel the OriginEndpoint is associated with.'),
  ),
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The date and time the OriginEndpoint was created.'),
  ),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the OriginEndpoint.'),
  ),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the OriginEndpoint.')),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe('A short string appended to the end of the OriginEndpoint URL.'),
  ),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe(
      'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
    ),
  ),
  'StartoverWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
  'TimeDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('The URL of the packaged OriginEndpoint for consumption.'),
  ),
  'Whitelist?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
    ),
  ),
}).configure({ ref: 'UpdateOriginEndpointResponse' })

export type UpdateOriginEndpointResponse = typeof UpdateOriginEndpointResponseSchema.infer

export const CmafPackageCreateOrUpdateParametersSchema = type({
  'Encryption?': type(CmafEncryptionSchema).and('unknown'),
  'HlsManifests?': type(ListOfHlsManifestCreateOrUpdateParametersSchema).and(
    type('unknown').describe('A list of HLS manifest configurations'),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
    ),
  ),
  'SegmentPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
    ),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
})
  .describe('A Common Media Application Format (CMAF) packaging configuration.')
  .configure({ ref: 'CmafPackageCreateOrUpdateParameters' })

export type CmafPackageCreateOrUpdateParameters =
  typeof CmafPackageCreateOrUpdateParametersSchema.infer

export const ConfigureLogsRequestSchema = type({
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'IngressAccessLogs?': type(IngressAccessLogsSchema).and('unknown'),
})
  .describe('the option to configure log subscription.')
  .configure({ ref: 'ConfigureLogsRequest' })

export type ConfigureLogsRequest = typeof ConfigureLogsRequestSchema.infer

export const CreateChannelRequestSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
})
  .describe('A new Channel configuration.')
  .configure({ ref: 'CreateChannelRequest' })

export type CreateChannelRequest = typeof CreateChannelRequestSchema.infer

export const CreateHarvestJobRequestSchema = type({
  EndTime: type(StringSchema).and(
    type('unknown').describe('The end of the time-window which will be harvested\n'),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
    ),
  ),
  OriginEndpointId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
    ),
  ),
  S3Destination: type(S3DestinationSchema).and('unknown'),
  StartTime: type(StringSchema).and(
    type('unknown').describe('The start of the time-window which will be harvested\n'),
  ),
})
  .describe('Configuration parameters used to create a new HarvestJob.')
  .configure({ ref: 'CreateHarvestJobRequest' })

export type CreateHarvestJobRequest = typeof CreateHarvestJobRequestSchema.infer

export const CreateOriginEndpointRequestSchema = type({
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  ChannelId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
    ),
  ),
  'CmafPackage?': type(CmafPackageCreateOrUpdateParametersSchema).and('unknown'),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the OriginEndpoint.'),
  ),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
    ),
  ),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe(
      'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
    ),
  ),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe(
      'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
    ),
  ),
  'StartoverWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
    ),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
  'TimeDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
    ),
  ),
  'Whitelist?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
    ),
  ),
})
  .describe('Configuration parameters used to create a new OriginEndpoint.')
  .configure({ ref: 'CreateOriginEndpointRequest' })

export type CreateOriginEndpointRequest = typeof CreateOriginEndpointRequestSchema.infer

export const DeleteChannelRequestSchema = type({}).configure({ ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = typeof DeleteChannelRequestSchema.infer

export const DeleteOriginEndpointRequestSchema = type({}).configure({
  ref: 'DeleteOriginEndpointRequest',
})

export type DeleteOriginEndpointRequest = typeof DeleteOriginEndpointRequestSchema.infer

export const DescribeChannelRequestSchema = type({}).configure({ ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = typeof DescribeChannelRequestSchema.infer

export const DescribeHarvestJobRequestSchema = type({}).configure({
  ref: 'DescribeHarvestJobRequest',
})

export type DescribeHarvestJobRequest = typeof DescribeHarvestJobRequestSchema.infer

export const DescribeOriginEndpointRequestSchema = type({}).configure({
  ref: 'DescribeOriginEndpointRequest',
})

export type DescribeOriginEndpointRequest = typeof DescribeOriginEndpointRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListChannelsRequestSchema = type({}).configure({ ref: 'ListChannelsRequest' })

export type ListChannelsRequest = typeof ListChannelsRequestSchema.infer

export const ListHarvestJobsRequestSchema = type({}).configure({ ref: 'ListHarvestJobsRequest' })

export type ListHarvestJobsRequest = typeof ListHarvestJobsRequestSchema.infer

export const ListOriginEndpointsRequestSchema = type({}).configure({
  ref: 'ListOriginEndpointsRequest',
})

export type ListOriginEndpointsRequest = typeof ListOriginEndpointsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RotateChannelCredentialsRequestSchema = type({}).configure({
  ref: 'RotateChannelCredentialsRequest',
})

export type RotateChannelCredentialsRequest = typeof RotateChannelCredentialsRequestSchema.infer

export const RotateIngestEndpointCredentialsRequestSchema = type({}).configure({
  ref: 'RotateIngestEndpointCredentialsRequest',
})

export type RotateIngestEndpointCredentialsRequest =
  typeof RotateIngestEndpointCredentialsRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and('unknown'),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateChannelRequestSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the Channel.'),
  ),
})
  .describe('Configuration parameters used to update the Channel.')
  .configure({ ref: 'UpdateChannelRequest' })

export type UpdateChannelRequest = typeof UpdateChannelRequestSchema.infer

export const UpdateOriginEndpointRequestSchema = type({
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'CmafPackage?': type(CmafPackageCreateOrUpdateParametersSchema).and('unknown'),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A short text description of the OriginEndpoint.'),
  ),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe(
      'A short string that will be appended to the end of the Endpoint URL.',
    ),
  ),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'Origination?': type(OriginationSchema).and(
    type('unknown').describe(
      'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
    ),
  ),
  'StartoverWindowSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
    ),
  ),
  'TimeDelaySeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
    ),
  ),
  'Whitelist?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
    ),
  ),
})
  .describe('Configuration parameters used to update an existing OriginEndpoint.')
  .configure({ ref: 'UpdateOriginEndpointRequest' })

export type UpdateOriginEndpointRequest = typeof UpdateOriginEndpointRequestSchema.infer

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
