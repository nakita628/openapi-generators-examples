import { t } from 'elysia'

export const StringSchema = t.String()

export const EgressAccessLogsSchema = t.Object(
  { LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Configure egress access logging.' },
)

export const IngestEndpointSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An endpoint for ingesting source content for a Channel.' },
)

export const ListOfIngestEndpointSchema = t.Array(IngestEndpointSchema)

export const HlsIngestSchema = t.Object(
  { IngestEndpoints: t.Optional(t.Intersect([ListOfIngestEndpointSchema, t.Unknown()])) },
  { description: 'An HTTP Live Streaming (HLS) ingest resource configuration.' },
)

export const IngressAccessLogsSchema = t.Object(
  { LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Configure ingress access logging.' },
)

export const TagsSchema = t.Record(t.String(), StringSchema, {
  description: 'A collection of tags associated with a resource',
})

export const ConfigureLogsResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  HlsIngest: t.Optional(t.Intersect([HlsIngestSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UnprocessableEntityExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const CreateChannelResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  HlsIngest: t.Optional(t.Intersect([HlsIngestSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const S3DestinationSchema = t.Object(
  {
    BucketName: t.Intersect([StringSchema, t.Unknown()]),
    ManifestKey: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration parameters for where in an S3 bucket to place the harvested content\n',
  },
)

export const StatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const CreateHarvestJobResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OriginEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  S3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const AuthorizationSchema = t.Object(
  {
    CdnIdentifierSecret: t.Intersect([StringSchema, t.Unknown()]),
    SecretsRoleArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'CDN Authorization credentials' },
)

export const CmafEncryptionMethodSchema = t.UnionEnum(['SAMPLE_AES', 'AES_CTR'], {
  description: 'The encryption method to use.',
  default: undefined,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const PresetSpeke20AudioSchema = t.UnionEnum(
  ['PRESET-AUDIO-1', 'PRESET-AUDIO-2', 'PRESET-AUDIO-3', 'SHARED', 'UNENCRYPTED'],
  { default: undefined },
)

export const PresetSpeke20VideoSchema = t.UnionEnum(
  [
    'PRESET-VIDEO-1',
    'PRESET-VIDEO-2',
    'PRESET-VIDEO-3',
    'PRESET-VIDEO-4',
    'PRESET-VIDEO-5',
    'PRESET-VIDEO-6',
    'PRESET-VIDEO-7',
    'PRESET-VIDEO-8',
    'SHARED',
    'UNENCRYPTED',
  ],
  { default: undefined },
)

export const EncryptionContractConfigurationSchema = t.Object(
  {
    PresetSpeke20Audio: t.Intersect([PresetSpeke20AudioSchema, t.Unknown()]),
    PresetSpeke20Video: t.Intersect([PresetSpeke20VideoSchema, t.Unknown()]),
  },
  {
    description:
      'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH or CMAF endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  },
)

export const ListOfStringSchema = t.Array(StringSchema)

export const SpekeKeyProviderSchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionContractConfiguration: t.Optional(
      t.Intersect([EncryptionContractConfigurationSchema, t.Unknown()]),
    ),
    ResourceId: t.Intersect([StringSchema, t.Unknown()]),
    RoleArn: t.Intersect([StringSchema, t.Unknown()]),
    SystemIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
    Url: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.',
  },
)

export const CmafEncryptionSchema = t.Object(
  {
    ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionMethod: t.Optional(t.Intersect([CmafEncryptionMethodSchema, t.Unknown()])),
    KeyRotationIntervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]),
  },
  { description: 'A Common Media Application Format (CMAF) encryption configuration.' },
)

export const AdMarkersSchema = t.UnionEnum(
  ['NONE', 'SCTE35_ENHANCED', 'PASSTHROUGH', 'DATERANGE'],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const PlaylistTypeSchema = t.UnionEnum(['NONE', 'EVENT', 'VOD'], { default: undefined })

export const AdTriggersElementSchema = t.UnionEnum(
  [
    'SPLICE_INSERT',
    'BREAK',
    'PROVIDER_ADVERTISEMENT',
    'DISTRIBUTOR_ADVERTISEMENT',
    'PROVIDER_PLACEMENT_OPPORTUNITY',
    'DISTRIBUTOR_PLACEMENT_OPPORTUNITY',
    'PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY',
    'DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY',
  ],
  { default: undefined },
)

export const AdTriggersSchema = t.Array(AdTriggersElementSchema, {
  description:
    'A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no\nad markers are output.  Specify multiple items to create ad markers for all of the included\nmessage types.\n',
})

export const AdsOnDeliveryRestrictionsSchema = t.UnionEnum(
  ['NONE', 'RESTRICTED', 'UNRESTRICTED', 'BOTH'],
  {
    description:
      'This setting allows the delivery restriction flags on SCTE-35 segmentation descriptors to\ndetermine whether a message signals an ad.  Choosing "NONE" means no SCTE-35 messages become\nads.  Choosing "RESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that\ncontain delivery restrictions will be treated as ads.  Choosing "UNRESTRICTED" means SCTE-35\nmessages of the types specified in AdTriggers that do not contain delivery restrictions will\nbe treated as ads.  Choosing "BOTH" means all SCTE-35 messages of the types specified in\nAdTriggers will be treated as ads.  Note that Splice Insert messages do not have these flags\nand are always treated as ads if specified in AdTriggers.\n',
    default: undefined,
  },
)

export const HlsManifestSchema = t.Object(
  {
    AdMarkers: t.Optional(t.Intersect([AdMarkersSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    IncludeIframeOnlyStream: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PlaylistType: t.Optional(t.Intersect([PlaylistTypeSchema, t.Unknown()])),
    PlaylistWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramDateTimeIntervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AdTriggers: t.Optional(t.Intersect([AdTriggersSchema, t.Unknown()])),
    AdsOnDeliveryRestrictions: t.Optional(
      t.Intersect([AdsOnDeliveryRestrictionsSchema, t.Unknown()]),
    ),
  },
  { description: 'A HTTP Live Streaming (HLS) manifest configuration.' },
)

export const ListOfHlsManifestSchema = t.Array(HlsManifestSchema)

export const StreamOrderSchema = t.UnionEnum(
  ['ORIGINAL', 'VIDEO_BITRATE_ASCENDING', 'VIDEO_BITRATE_DESCENDING'],
  { default: undefined },
)

export const StreamSelectionSchema = t.Object(
  {
    MaxVideoBitsPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinVideoBitsPerSecond: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamOrder: t.Optional(t.Intersect([StreamOrderSchema, t.Unknown()])),
  },
  { description: 'A StreamSelection configuration.' },
)

export const CmafPackageSchema = t.Object(
  {
    Encryption: t.Optional(t.Intersect([CmafEncryptionSchema, t.Unknown()])),
    HlsManifests: t.Optional(t.Intersect([ListOfHlsManifestSchema, t.Unknown()])),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
  },
  { description: 'A Common Media Application Format (CMAF) packaging configuration.' },
)

export const DashEncryptionSchema = t.Object(
  {
    KeyRotationIntervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]),
  },
  { description: 'A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.' },
)

export const ManifestLayoutSchema = t.UnionEnum(['FULL', 'COMPACT'], { default: undefined })

export const PeriodTriggersElementSchema = t.Literal('ADS')

export const ListOfPeriodTriggersElementSchema = t.Array(PeriodTriggersElementSchema)

export const ProfileSchema = t.UnionEnum(['NONE', 'HBBTV_1_5', 'HYBRIDCAST', 'DVB_DASH_2014'], {
  default: undefined,
})

export const SegmentTemplateFormatSchema = t.UnionEnum(
  ['NUMBER_WITH_TIMELINE', 'TIME_WITH_TIMELINE', 'NUMBER_WITH_DURATION'],
  { default: undefined },
)

export const UtcTimingSchema = t.UnionEnum(['NONE', 'HTTP-HEAD', 'HTTP-ISO', 'HTTP-XSDATE'], {
  default: undefined,
})

export const DashPackageSchema = t.Object(
  {
    AdTriggers: t.Optional(t.Intersect([AdTriggersSchema, t.Unknown()])),
    AdsOnDeliveryRestrictions: t.Optional(
      t.Intersect([AdsOnDeliveryRestrictionsSchema, t.Unknown()]),
    ),
    Encryption: t.Optional(t.Intersect([DashEncryptionSchema, t.Unknown()])),
    IncludeIframeOnlyStream: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ManifestLayout: t.Optional(t.Intersect([ManifestLayoutSchema, t.Unknown()])),
    ManifestWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinBufferTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinUpdatePeriodSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    PeriodTriggers: t.Optional(t.Intersect([ListOfPeriodTriggersElementSchema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([ProfileSchema, t.Unknown()])),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentTemplateFormat: t.Optional(t.Intersect([SegmentTemplateFormatSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
    SuggestedPresentationDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UtcTiming: t.Optional(t.Intersect([UtcTimingSchema, t.Unknown()])),
    UtcTimingUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.' },
)

export const EncryptionMethodSchema = t.UnionEnum(['AES_128', 'SAMPLE_AES'], { default: undefined })

export const HlsEncryptionSchema = t.Object(
  {
    ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionMethod: t.Optional(t.Intersect([EncryptionMethodSchema, t.Unknown()])),
    KeyRotationIntervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RepeatExtXKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]),
  },
  { description: 'An HTTP Live Streaming (HLS) encryption configuration.' },
)

export const HlsPackageSchema = t.Object(
  {
    AdMarkers: t.Optional(t.Intersect([AdMarkersSchema, t.Unknown()])),
    AdTriggers: t.Optional(t.Intersect([AdTriggersSchema, t.Unknown()])),
    AdsOnDeliveryRestrictions: t.Optional(
      t.Intersect([AdsOnDeliveryRestrictionsSchema, t.Unknown()]),
    ),
    Encryption: t.Optional(t.Intersect([HlsEncryptionSchema, t.Unknown()])),
    IncludeDvbSubtitles: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeIframeOnlyStream: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PlaylistType: t.Optional(t.Intersect([PlaylistTypeSchema, t.Unknown()])),
    PlaylistWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramDateTimeIntervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
    UseAudioRenditionGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
)

export const MssEncryptionSchema = t.Object(
  { SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]) },
  { description: 'A Microsoft Smooth Streaming (MSS) encryption configuration.' },
)

export const MssPackageSchema = t.Object(
  {
    Encryption: t.Optional(t.Intersect([MssEncryptionSchema, t.Unknown()])),
    ManifestWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
  },
  { description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' },
)

export const OriginationSchema = t.UnionEnum(['ALLOW', 'DENY'], { default: undefined })

export const CreateOriginEndpointResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
  ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
  Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
  StartoverWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  TimeDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Whitelist: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const HlsManifestCreateOrUpdateParametersSchema = t.Object(
  {
    AdMarkers: t.Optional(t.Intersect([AdMarkersSchema, t.Unknown()])),
    AdTriggers: t.Optional(t.Intersect([AdTriggersSchema, t.Unknown()])),
    AdsOnDeliveryRestrictions: t.Optional(
      t.Intersect([AdsOnDeliveryRestrictionsSchema, t.Unknown()]),
    ),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    IncludeIframeOnlyStream: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PlaylistType: t.Optional(t.Intersect([PlaylistTypeSchema, t.Unknown()])),
    PlaylistWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ProgramDateTimeIntervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A HTTP Live Streaming (HLS) manifest configuration.' },
)

export const ListOfHlsManifestCreateOrUpdateParametersSchema = t.Array(
  HlsManifestCreateOrUpdateParametersSchema,
)

export const DeleteChannelResponseSchema = t.Object({})

export const DeleteOriginEndpointResponseSchema = t.Object({})

export const DescribeChannelResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  HlsIngest: t.Optional(t.Intersect([HlsIngestSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DescribeHarvestJobResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OriginEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  S3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const DescribeOriginEndpointResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
  ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
  Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
  StartoverWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  TimeDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Whitelist: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const ChannelSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
    HlsIngest: t.Optional(t.Intersect([HlsIngestSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'A Channel resource configuration.' },
)

export const ListOfChannelSchema = t.Array(ChannelSchema)

export const ListChannelsResponseSchema = t.Object({
  Channels: t.Optional(t.Intersect([ListOfChannelSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const HarvestJobSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginEndpointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  { description: 'A HarvestJob resource configuration' },
)

export const ListOfHarvestJobSchema = t.Array(HarvestJobSchema)

export const ListHarvestJobsResponseSchema = t.Object({
  HarvestJobs: t.Optional(t.Intersect([ListOfHarvestJobSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const OriginEndpointSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
    ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
    Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
    StartoverWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    TimeDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Whitelist: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'An OriginEndpoint resource configuration.' },
)

export const ListOfOriginEndpointSchema = t.Array(OriginEndpointSchema)

export const ListOriginEndpointsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OriginEndpoints: t.Optional(t.Intersect([ListOfOriginEndpointSchema, t.Unknown()])),
})

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const RotateChannelCredentialsResponseSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
    HlsIngest: t.Optional(t.Intersect([HlsIngestSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { deprecated: true },
)

export const RotateIngestEndpointCredentialsResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  HlsIngest: t.Optional(t.Intersect([HlsIngestSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateChannelResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  HlsIngest: t.Optional(t.Intersect([HlsIngestSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateOriginEndpointResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
  ChannelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
  Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
  StartoverWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  TimeDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Whitelist: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const CmafPackageCreateOrUpdateParametersSchema = t.Object(
  {
    Encryption: t.Optional(t.Intersect([CmafEncryptionSchema, t.Unknown()])),
    HlsManifests: t.Optional(
      t.Intersect([ListOfHlsManifestCreateOrUpdateParametersSchema, t.Unknown()]),
    ),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
  },
  { description: 'A Common Media Application Format (CMAF) packaging configuration.' },
)

export const ConfigureLogsRequestSchema = t.Object(
  {
    EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
    IngressAccessLogs: t.Optional(t.Intersect([IngressAccessLogsSchema, t.Unknown()])),
  },
  { title: 'ConfigureLogsRequest', description: 'the option to configure log subscription.' },
)

export const CreateChannelRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateChannelRequest', description: 'A new Channel configuration.' },
)

export const CreateHarvestJobRequestSchema = t.Object(
  {
    EndTime: t.Intersect([StringSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    OriginEndpointId: t.Intersect([StringSchema, t.Unknown()]),
    S3Destination: t.Intersect([S3DestinationSchema, t.Unknown()]),
    StartTime: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'CreateHarvestJobRequest',
    description: 'Configuration parameters used to create a new HarvestJob.',
  },
)

export const CreateOriginEndpointRequestSchema = t.Object(
  {
    Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
    ChannelId: t.Intersect([StringSchema, t.Unknown()]),
    CmafPackage: t.Optional(t.Intersect([CmafPackageCreateOrUpdateParametersSchema, t.Unknown()])),
    DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
    Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
    StartoverWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    TimeDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Whitelist: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    title: 'CreateOriginEndpointRequest',
    description: 'Configuration parameters used to create a new OriginEndpoint.',
  },
)

export const DeleteChannelRequestSchema = t.Object({}, { title: 'DeleteChannelRequest' })

export const DeleteOriginEndpointRequestSchema = t.Object(
  {},
  { title: 'DeleteOriginEndpointRequest' },
)

export const DescribeChannelRequestSchema = t.Object({}, { title: 'DescribeChannelRequest' })

export const DescribeHarvestJobRequestSchema = t.Object({}, { title: 'DescribeHarvestJobRequest' })

export const DescribeOriginEndpointRequestSchema = t.Object(
  {},
  { title: 'DescribeOriginEndpointRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListChannelsRequestSchema = t.Object({}, { title: 'ListChannelsRequest' })

export const ListHarvestJobsRequestSchema = t.Object({}, { title: 'ListHarvestJobsRequest' })

export const ListOriginEndpointsRequestSchema = t.Object(
  {},
  { title: 'ListOriginEndpointsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const RotateChannelCredentialsRequestSchema = t.Object(
  {},
  { title: 'RotateChannelCredentialsRequest', deprecated: true },
)

export const RotateIngestEndpointCredentialsRequestSchema = t.Object(
  {},
  { title: 'RotateIngestEndpointCredentialsRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateChannelRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    title: 'UpdateChannelRequest',
    description: 'Configuration parameters used to update the Channel.',
  },
)

export const UpdateOriginEndpointRequestSchema = t.Object(
  {
    Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
    CmafPackage: t.Optional(t.Intersect([CmafPackageCreateOrUpdateParametersSchema, t.Unknown()])),
    DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
    Origination: t.Optional(t.Intersect([OriginationSchema, t.Unknown()])),
    StartoverWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TimeDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Whitelist: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    title: 'UpdateOriginEndpointRequest',
    description: 'Configuration parameters used to update an existing OriginEndpoint.',
  },
)
