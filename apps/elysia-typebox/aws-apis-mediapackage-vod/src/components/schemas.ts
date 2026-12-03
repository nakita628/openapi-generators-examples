import { t } from 'elysia'

export const StringSchema = t.String()

export const AuthorizationSchema = t.Object(
  {
    CdnIdentifierSecret: t.Intersect([StringSchema, t.Unknown()]),
    SecretsRoleArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'CDN Authorization credentials' },
)

export const EgressAccessLogsSchema = t.Object(
  { LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Configure egress access logging.' },
)

export const TagsSchema = t.Record(t.String(), StringSchema, {
  description: 'A collection of tags associated with a resource',
})

export const ConfigureLogsResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UnprocessableEntityExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const EgressEndpointSchema = t.Object(
  {
    PackagingConfigurationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The endpoint URL used to access an Asset using one PackagingConfiguration.' },
)

export const ListOfEgressEndpointSchema = t.Array(EgressEndpointSchema)

export const CreateAssetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressEndpoints: t.Optional(t.Intersect([ListOfEgressEndpointSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PackagingGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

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
      'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  },
)

export const ListOfStringSchema = t.Array(StringSchema)

export const SpekeKeyProviderSchema = t.Object(
  {
    EncryptionContractConfiguration: t.Optional(
      t.Intersect([EncryptionContractConfigurationSchema, t.Unknown()]),
    ),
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
    SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]),
  },
  { description: 'A CMAF encryption configuration.' },
)

export const AdMarkersSchema = t.UnionEnum(['NONE', 'SCTE35_ENHANCED', 'PASSTHROUGH'], {
  default: undefined,
})

export const BooleanSchema = t.Boolean()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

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

export const HlsManifestSchema = t.Object(
  {
    AdMarkers: t.Optional(t.Intersect([AdMarkersSchema, t.Unknown()])),
    IncludeIframeOnlyStream: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProgramDateTimeIntervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RepeatExtXKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
  },
  { description: 'An HTTP Live Streaming (HLS) manifest configuration.' },
)

export const ListOfHlsManifestSchema = t.Array(HlsManifestSchema)

export const CmafPackageSchema = t.Object(
  {
    Encryption: t.Optional(t.Intersect([CmafEncryptionSchema, t.Unknown()])),
    HlsManifests: t.Intersect([ListOfHlsManifestSchema, t.Unknown()]),
    IncludeEncoderConfigurationInSegments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A CMAF packaging configuration.' },
)

export const ManifestLayoutSchema = t.UnionEnum(['FULL', 'COMPACT'], { default: undefined })

export const ProfileSchema = t.UnionEnum(['NONE', 'HBBTV_1_5'], { default: undefined })

export const ScteMarkersSourceSchema = t.UnionEnum(['SEGMENTS', 'MANIFEST'], { default: undefined })

export const DashManifestSchema = t.Object(
  {
    ManifestLayout: t.Optional(t.Intersect([ManifestLayoutSchema, t.Unknown()])),
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MinBufferTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Profile: t.Optional(t.Intersect([ProfileSchema, t.Unknown()])),
    ScteMarkersSource: t.Optional(t.Intersect([ScteMarkersSourceSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
  },
  { description: 'A DASH manifest configuration.' },
)

export const ListOfDashManifestSchema = t.Array(DashManifestSchema)

export const DashEncryptionSchema = t.Object(
  { SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]) },
  { description: 'A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.' },
)

export const PeriodTriggersElementSchema = t.Literal('ADS')

export const ListOfPeriodTriggersElementSchema = t.Array(PeriodTriggersElementSchema)

export const SegmentTemplateFormatSchema = t.UnionEnum(
  ['NUMBER_WITH_TIMELINE', 'TIME_WITH_TIMELINE', 'NUMBER_WITH_DURATION'],
  { default: undefined },
)

export const DashPackageSchema = t.Object(
  {
    DashManifests: t.Intersect([ListOfDashManifestSchema, t.Unknown()]),
    Encryption: t.Optional(t.Intersect([DashEncryptionSchema, t.Unknown()])),
    IncludeEncoderConfigurationInSegments: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IncludeIframeOnlyStream: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PeriodTriggers: t.Optional(t.Intersect([ListOfPeriodTriggersElementSchema, t.Unknown()])),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SegmentTemplateFormat: t.Optional(t.Intersect([SegmentTemplateFormatSchema, t.Unknown()])),
  },
  { description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.' },
)

export const EncryptionMethodSchema = t.UnionEnum(['AES_128', 'SAMPLE_AES'], { default: undefined })

export const HlsEncryptionSchema = t.Object(
  {
    ConstantInitializationVector: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionMethod: t.Optional(t.Intersect([EncryptionMethodSchema, t.Unknown()])),
    SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]),
  },
  { description: 'An HTTP Live Streaming (HLS) encryption configuration.' },
)

export const HlsPackageSchema = t.Object(
  {
    Encryption: t.Optional(t.Intersect([HlsEncryptionSchema, t.Unknown()])),
    HlsManifests: t.Intersect([ListOfHlsManifestSchema, t.Unknown()]),
    IncludeDvbSubtitles: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UseAudioRenditionGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
)

export const MssEncryptionSchema = t.Object(
  { SpekeKeyProvider: t.Intersect([SpekeKeyProviderSchema, t.Unknown()]) },
  { description: 'A Microsoft Smooth Streaming (MSS) encryption configuration.' },
)

export const MssManifestSchema = t.Object(
  {
    ManifestName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
  },
  { description: 'A Microsoft Smooth Streaming (MSS) manifest configuration.' },
)

export const ListOfMssManifestSchema = t.Array(MssManifestSchema)

export const MssPackageSchema = t.Object(
  {
    Encryption: t.Optional(t.Intersect([MssEncryptionSchema, t.Unknown()])),
    MssManifests: t.Intersect([ListOfMssManifestSchema, t.Unknown()]),
    SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' },
)

export const CreatePackagingConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
  HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
  PackagingGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const CreatePackagingGroupResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DeleteAssetResponseSchema = t.Object({})

export const DeletePackagingConfigurationResponseSchema = t.Object({})

export const DeletePackagingGroupResponseSchema = t.Object({})

export const DescribeAssetResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressEndpoints: t.Optional(t.Intersect([ListOfEgressEndpointSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PackagingGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DescribePackagingConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
  HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
  PackagingGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const DescribePackagingGroupResponseSchema = t.Object({
  ApproximateAssetCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const AssetShallowSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PackagingGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'A MediaPackage VOD Asset resource.' },
)

export const ListOfAssetShallowSchema = t.Array(AssetShallowSchema)

export const ListAssetsResponseSchema = t.Object({
  Assets: t.Optional(t.Intersect([ListOfAssetShallowSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PackagingConfigurationSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
    HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
    PackagingGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'A MediaPackage VOD PackagingConfiguration resource.' },
)

export const ListOfPackagingConfigurationSchema = t.Array(PackagingConfigurationSchema)

export const ListPackagingConfigurationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PackagingConfigurations: t.Optional(
    t.Intersect([ListOfPackagingConfigurationSchema, t.Unknown()]),
  ),
})

export const PackagingGroupSchema = t.Object(
  {
    ApproximateAssetCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'A MediaPackage VOD PackagingGroup resource.' },
)

export const ListOfPackagingGroupSchema = t.Array(PackagingGroupSchema)

export const ListPackagingGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PackagingGroups: t.Optional(t.Intersect([ListOfPackagingGroupSchema, t.Unknown()])),
})

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const UpdatePackagingGroupResponseSchema = t.Object({
  ApproximateAssetCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ConfigureLogsRequestSchema = t.Object(
  { EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])) },
  { title: 'ConfigureLogsRequest', description: 'The option to configure log subscription.' },
)

export const CreateAssetRequestSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    PackagingGroupId: t.Intersect([StringSchema, t.Unknown()]),
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceArn: t.Intersect([StringSchema, t.Unknown()]),
    SourceRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateAssetRequest', description: 'A new MediaPackage VOD Asset configuration.' },
)

export const CreatePackagingConfigurationRequestSchema = t.Object(
  {
    CmafPackage: t.Optional(t.Intersect([CmafPackageSchema, t.Unknown()])),
    DashPackage: t.Optional(t.Intersect([DashPackageSchema, t.Unknown()])),
    HlsPackage: t.Optional(t.Intersect([HlsPackageSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    MssPackage: t.Optional(t.Intersect([MssPackageSchema, t.Unknown()])),
    PackagingGroupId: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreatePackagingConfigurationRequest',
    description: 'A new MediaPackage VOD PackagingConfiguration resource configuration.',
  },
)

export const CreatePackagingGroupRequestSchema = t.Object(
  {
    Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])),
    EgressAccessLogs: t.Optional(t.Intersect([EgressAccessLogsSchema, t.Unknown()])),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreatePackagingGroupRequest',
    description: 'A new MediaPackage VOD PackagingGroup resource configuration.',
  },
)

export const DeleteAssetRequestSchema = t.Object({}, { title: 'DeleteAssetRequest' })

export const DeletePackagingConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeletePackagingConfigurationRequest' },
)

export const DeletePackagingGroupRequestSchema = t.Object(
  {},
  { title: 'DeletePackagingGroupRequest' },
)

export const DescribeAssetRequestSchema = t.Object({}, { title: 'DescribeAssetRequest' })

export const DescribePackagingConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribePackagingConfigurationRequest' },
)

export const DescribePackagingGroupRequestSchema = t.Object(
  {},
  { title: 'DescribePackagingGroupRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListAssetsRequestSchema = t.Object({}, { title: 'ListAssetsRequest' })

export const ListPackagingConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListPackagingConfigurationsRequest' },
)

export const ListPackagingGroupsRequestSchema = t.Object(
  {},
  { title: 'ListPackagingGroupsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdatePackagingGroupRequestSchema = t.Object(
  { Authorization: t.Optional(t.Intersect([AuthorizationSchema, t.Unknown()])) },
  {
    title: 'UpdatePackagingGroupRequest',
    description: 'A MediaPackage VOD PackagingGroup resource configuration.',
  },
)
