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

export const AuthorizationSchema = Type.Object(
  {
    CdnIdentifierSecret: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
      }),
    ]),
    SecretsRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
      }),
    ]),
  },
  { ref: 'Authorization', description: 'CDN Authorization credentials' },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const EgressAccessLogsSchema = Type.Object(
  {
    LogGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Customize the log group name.' })]),
    ),
  },
  { ref: 'EgressAccessLogs', description: 'Configure egress access logging.' },
)

export type EgressAccessLogs = Static<typeof EgressAccessLogsSchema>

export const TagsSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'Tags',
  description: 'A collection of tags associated with a resource',
})

export type Tags = Static<typeof TagsSchema>

export const ConfigureLogsResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the PackagingGroup.' })]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingGroup was created.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The fully qualified domain name for Assets in the PackagingGroup.',
        }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'ConfigureLogsResponse' },
)

export type ConfigureLogsResponse = Static<typeof ConfigureLogsResponseSchema>

export const UnprocessableEntityExceptionSchema = Type.Any({ ref: 'UnprocessableEntityException' })

export type UnprocessableEntityException = Static<typeof UnprocessableEntityExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const EgressEndpointSchema = Type.Object(
  {
    PackagingConfigurationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of the PackagingConfiguration being applied to the Asset.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The current processing status of the asset used for the packaging configuration. The status can be either QUEUED, PROCESSING, PLAYABLE, or FAILED. Status information won't be available for most assets ingested before 2021-09-30.",
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of the parent manifest for the repackaged Asset.' }),
      ]),
    ),
  },
  {
    ref: 'EgressEndpoint',
    description: 'The endpoint URL used to access an Asset using one PackagingConfiguration.',
  },
)

export type EgressEndpoint = Static<typeof EgressEndpointSchema>

export const ListOfEgressEndpointSchema = Type.Array(EgressEndpointSchema, {
  ref: '__listOfEgressEndpoint',
})

export type ListOfEgressEndpoint = Static<typeof ListOfEgressEndpointSchema>

export const CreateAssetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the Asset.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the Asset was initially submitted for Ingest.' }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfEgressEndpointSchema,
        Type.Any({ description: 'The list of egress endpoints available for the Asset.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the Asset.' }),
      ]),
    ),
    PackagingGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the PackagingGroup for the Asset.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource ID to include in SPEKE key requests.' }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ARN of the source object in S3.' })]),
    ),
    SourceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IAM role_arn used to access the source S3 bucket.' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'CreateAssetResponse' },
)

export type CreateAssetResponse = Static<typeof CreateAssetResponseSchema>

export const PresetSpeke20AudioSchema = Type.Union(
  [
    Type.Literal('PRESET-AUDIO-1'),
    Type.Literal('PRESET-AUDIO-2'),
    Type.Literal('PRESET-AUDIO-3'),
    Type.Literal('SHARED'),
    Type.Literal('UNENCRYPTED'),
  ],
  { ref: 'PresetSpeke20Audio' },
)

export type PresetSpeke20Audio = Static<typeof PresetSpeke20AudioSchema>

export const PresetSpeke20VideoSchema = Type.Union(
  [
    Type.Literal('PRESET-VIDEO-1'),
    Type.Literal('PRESET-VIDEO-2'),
    Type.Literal('PRESET-VIDEO-3'),
    Type.Literal('PRESET-VIDEO-4'),
    Type.Literal('PRESET-VIDEO-5'),
    Type.Literal('PRESET-VIDEO-6'),
    Type.Literal('PRESET-VIDEO-7'),
    Type.Literal('PRESET-VIDEO-8'),
    Type.Literal('SHARED'),
    Type.Literal('UNENCRYPTED'),
  ],
  { ref: 'PresetSpeke20Video' },
)

export type PresetSpeke20Video = Static<typeof PresetSpeke20VideoSchema>

export const EncryptionContractConfigurationSchema = Type.Object(
  {
    PresetSpeke20Audio: Type.Intersect([
      PresetSpeke20AudioSchema,
      Type.Any({ description: 'A collection of audio encryption presets.' }),
    ]),
    PresetSpeke20Video: Type.Intersect([
      PresetSpeke20VideoSchema,
      Type.Any({ description: 'A collection of video encryption presets.' }),
    ]),
  },
  {
    ref: 'EncryptionContractConfiguration',
    description:
      'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  },
)

export type EncryptionContractConfiguration = Static<typeof EncryptionContractConfigurationSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const SpekeKeyProviderSchema = Type.Object(
  {
    EncryptionContractConfiguration: Type.Optional(
      Type.Intersect([EncryptionContractConfigurationSchema, Type.Any()]),
    ),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'An Amazon Resource Name (ARN) of an IAM role that AWS Elemental\nMediaPackage will assume when accessing the key provider service.\n',
      }),
    ]),
    SystemIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'The system IDs to include in key requests.' }),
    ]),
    Url: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The URL of the external key provider service.' }),
    ]),
  },
  {
    ref: 'SpekeKeyProvider',
    description:
      'A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.',
  },
)

export type SpekeKeyProvider = Static<typeof SpekeKeyProviderSchema>

export const CmafEncryptionSchema = Type.Object(
  {
    ConstantInitializationVector: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "An optional 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting blocks. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).",
        }),
      ]),
    ),
    SpekeKeyProvider: Type.Intersect([SpekeKeyProviderSchema, Type.Any()]),
  },
  { ref: 'CmafEncryption', description: 'A CMAF encryption configuration.' },
)

export type CmafEncryption = Static<typeof CmafEncryptionSchema>

export const AdMarkersSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('SCTE35_ENHANCED'), Type.Literal('PASSTHROUGH')],
  { ref: 'AdMarkers' },
)

export type AdMarkers = Static<typeof AdMarkersSchema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const StreamOrderSchema = Type.Union(
  [
    Type.Literal('ORIGINAL'),
    Type.Literal('VIDEO_BITRATE_ASCENDING'),
    Type.Literal('VIDEO_BITRATE_DESCENDING'),
  ],
  { ref: 'StreamOrder' },
)

export type StreamOrder = Static<typeof StreamOrderSchema>

export const StreamSelectionSchema = Type.Object(
  {
    MaxVideoBitsPerSecond: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum video bitrate (bps) to include in output.' }),
      ]),
    ),
    MinVideoBitsPerSecond: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The minimum video bitrate (bps) to include in output.' }),
      ]),
    ),
    StreamOrder: Type.Optional(
      Type.Intersect([
        StreamOrderSchema,
        Type.Any({
          description: 'A directive that determines the order of streams in the output.',
        }),
      ]),
    ),
  },
  { ref: 'StreamSelection', description: 'A StreamSelection configuration.' },
)

export type StreamSelection = Static<typeof StreamSelectionSchema>

export const HlsManifestSchema = Type.Object(
  {
    AdMarkers: Type.Optional(
      Type.Intersect([
        AdMarkersSchema,
        Type.Any({
          description:
            'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n',
        }),
      ]),
    ),
    IncludeIframeOnlyStream: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'When enabled, an I-Frame only stream will be included in the output.',
        }),
      ]),
    ),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional string to include in the name of the manifest.' }),
      ]),
    ),
    ProgramDateTimeIntervalSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
        }),
      ]),
    ),
    RepeatExtXKey: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'When enabled, the EXT-X-KEY tag will be repeated in output manifests.',
        }),
      ]),
    ),
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
  },
  { ref: 'HlsManifest', description: 'An HTTP Live Streaming (HLS) manifest configuration.' },
)

export type HlsManifest = Static<typeof HlsManifestSchema>

export const ListOfHlsManifestSchema = Type.Array(HlsManifestSchema, { ref: '__listOfHlsManifest' })

export type ListOfHlsManifest = Static<typeof ListOfHlsManifestSchema>

export const CmafPackageSchema = Type.Object(
  {
    Encryption: Type.Optional(Type.Intersect([CmafEncryptionSchema, Type.Any()])),
    HlsManifests: Type.Intersect([
      ListOfHlsManifestSchema,
      Type.Any({ description: 'A list of HLS manifest configurations.' }),
    ]),
    IncludeEncoderConfigurationInSegments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
        }),
      ]),
    ),
    SegmentDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
        }),
      ]),
    ),
  },
  { ref: 'CmafPackage', description: 'A CMAF packaging configuration.' },
)

export type CmafPackage = Static<typeof CmafPackageSchema>

export const ManifestLayoutSchema = Type.Union([Type.Literal('FULL'), Type.Literal('COMPACT')], {
  ref: 'ManifestLayout',
})

export type ManifestLayout = Static<typeof ManifestLayoutSchema>

export const ProfileSchema = Type.Union([Type.Literal('NONE'), Type.Literal('HBBTV_1_5')], {
  ref: 'Profile',
})

export type Profile = Static<typeof ProfileSchema>

export const ScteMarkersSourceSchema = Type.Union(
  [Type.Literal('SEGMENTS'), Type.Literal('MANIFEST')],
  { ref: 'ScteMarkersSource' },
)

export type ScteMarkersSource = Static<typeof ScteMarkersSourceSchema>

export const DashManifestSchema = Type.Object(
  {
    ManifestLayout: Type.Optional(
      Type.Intersect([
        ManifestLayoutSchema,
        Type.Any({
          description:
            'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
        }),
      ]),
    ),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional string to include in the name of the manifest.' }),
      ]),
    ),
    MinBufferTimeSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
        }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([
        ProfileSchema,
        Type.Any({
          description:
            'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled.',
        }),
      ]),
    ),
    ScteMarkersSource: Type.Optional(
      Type.Intersect([
        ScteMarkersSourceSchema,
        Type.Any({
          description:
            'The source of scte markers used. When set to SEGMENTS, the scte markers are sourced from the segments of the ingested content. When set to MANIFEST, the scte markers are sourced from the manifest of the ingested content.',
        }),
      ]),
    ),
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
  },
  { ref: 'DashManifest', description: 'A DASH manifest configuration.' },
)

export type DashManifest = Static<typeof DashManifestSchema>

export const ListOfDashManifestSchema = Type.Array(DashManifestSchema, {
  ref: '__listOfDashManifest',
})

export type ListOfDashManifest = Static<typeof ListOfDashManifestSchema>

export const DashEncryptionSchema = Type.Object(
  { SpekeKeyProvider: Type.Intersect([SpekeKeyProviderSchema, Type.Any()]) },
  {
    ref: 'DashEncryption',
    description: 'A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.',
  },
)

export type DashEncryption = Static<typeof DashEncryptionSchema>

export const PeriodTriggersElementSchema = Type.Literal('ADS', { ref: '__PeriodTriggersElement' })

export type PeriodTriggersElement = Static<typeof PeriodTriggersElementSchema>

export const ListOfPeriodTriggersElementSchema = Type.Array(PeriodTriggersElementSchema, {
  ref: '__listOf__PeriodTriggersElement',
})

export type ListOfPeriodTriggersElement = Static<typeof ListOfPeriodTriggersElementSchema>

export const SegmentTemplateFormatSchema = Type.Union(
  [
    Type.Literal('NUMBER_WITH_TIMELINE'),
    Type.Literal('TIME_WITH_TIMELINE'),
    Type.Literal('NUMBER_WITH_DURATION'),
  ],
  { ref: 'SegmentTemplateFormat' },
)

export type SegmentTemplateFormat = Static<typeof SegmentTemplateFormatSchema>

export const DashPackageSchema = Type.Object(
  {
    DashManifests: Type.Intersect([
      ListOfDashManifestSchema,
      Type.Any({ description: 'A list of DASH manifest configurations.' }),
    ]),
    Encryption: Type.Optional(Type.Intersect([DashEncryptionSchema, Type.Any()])),
    IncludeEncoderConfigurationInSegments: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
        }),
      ]),
    ),
    IncludeIframeOnlyStream: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'When enabled, an I-Frame only stream will be included in the output.',
        }),
      ]),
    ),
    PeriodTriggers: Type.Optional(
      Type.Intersect([
        ListOfPeriodTriggersElementSchema,
        Type.Any({
          description:
            'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
        }),
      ]),
    ),
    SegmentDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
        }),
      ]),
    ),
    SegmentTemplateFormat: Type.Optional(
      Type.Intersect([
        SegmentTemplateFormatSchema,
        Type.Any({
          description:
            'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
        }),
      ]),
    ),
  },
  {
    ref: 'DashPackage',
    description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
  },
)

export type DashPackage = Static<typeof DashPackageSchema>

export const EncryptionMethodSchema = Type.Union(
  [Type.Literal('AES_128'), Type.Literal('SAMPLE_AES')],
  { ref: 'EncryptionMethod' },
)

export type EncryptionMethod = Static<typeof EncryptionMethodSchema>

export const HlsEncryptionSchema = Type.Object(
  {
    ConstantInitializationVector: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A constant initialization vector for encryption (optional).\nWhen not specified the initialization vector will be periodically rotated.\n',
        }),
      ]),
    ),
    EncryptionMethod: Type.Optional(
      Type.Intersect([
        EncryptionMethodSchema,
        Type.Any({ description: 'The encryption method to use.' }),
      ]),
    ),
    SpekeKeyProvider: Type.Intersect([SpekeKeyProviderSchema, Type.Any()]),
  },
  { ref: 'HlsEncryption', description: 'An HTTP Live Streaming (HLS) encryption configuration.' },
)

export type HlsEncryption = Static<typeof HlsEncryptionSchema>

export const HlsPackageSchema = Type.Object(
  {
    Encryption: Type.Optional(Type.Intersect([HlsEncryptionSchema, Type.Any()])),
    HlsManifests: Type.Intersect([
      ListOfHlsManifestSchema,
      Type.Any({ description: 'A list of HLS manifest configurations.' }),
    ]),
    IncludeDvbSubtitles: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
        }),
      ]),
    ),
    SegmentDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
        }),
      ]),
    ),
    UseAudioRenditionGroup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When enabled, audio streams will be placed in rendition groups in the output.',
        }),
      ]),
    ),
  },
  { ref: 'HlsPackage', description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
)

export type HlsPackage = Static<typeof HlsPackageSchema>

export const MssEncryptionSchema = Type.Object(
  { SpekeKeyProvider: Type.Intersect([SpekeKeyProviderSchema, Type.Any()]) },
  {
    ref: 'MssEncryption',
    description: 'A Microsoft Smooth Streaming (MSS) encryption configuration.',
  },
)

export type MssEncryption = Static<typeof MssEncryptionSchema>

export const MssManifestSchema = Type.Object(
  {
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An optional string to include in the name of the manifest.' }),
      ]),
    ),
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
  },
  { ref: 'MssManifest', description: 'A Microsoft Smooth Streaming (MSS) manifest configuration.' },
)

export type MssManifest = Static<typeof MssManifestSchema>

export const ListOfMssManifestSchema = Type.Array(MssManifestSchema, { ref: '__listOfMssManifest' })

export type ListOfMssManifest = Static<typeof ListOfMssManifestSchema>

export const MssPackageSchema = Type.Object(
  {
    Encryption: Type.Optional(Type.Intersect([MssEncryptionSchema, Type.Any()])),
    MssManifests: Type.Intersect([
      ListOfMssManifestSchema,
      Type.Any({ description: 'A list of MSS manifest configurations.' }),
    ]),
    SegmentDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The duration (in seconds) of each segment.' }),
      ]),
    ),
  },
  { ref: 'MssPackage', description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' },
)

export type MssPackage = Static<typeof MssPackageSchema>

export const CreatePackagingConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the PackagingConfiguration.' }),
      ]),
    ),
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingConfiguration was created.' }),
      ]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the PackagingConfiguration.' }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    PackagingGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of a PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'CreatePackagingConfigurationResponse' },
)

export type CreatePackagingConfigurationResponse = Static<
  typeof CreatePackagingConfigurationResponseSchema
>

export const CreatePackagingGroupResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the PackagingGroup.' })]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingGroup was created.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The fully qualified domain name for Assets in the PackagingGroup.',
        }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'CreatePackagingGroupResponse' },
)

export type CreatePackagingGroupResponse = Static<typeof CreatePackagingGroupResponseSchema>

export const DeleteAssetResponseSchema = Type.Object({}, { ref: 'DeleteAssetResponse' })

export type DeleteAssetResponse = Static<typeof DeleteAssetResponseSchema>

export const DeletePackagingConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeletePackagingConfigurationResponse' },
)

export type DeletePackagingConfigurationResponse = Static<
  typeof DeletePackagingConfigurationResponseSchema
>

export const DeletePackagingGroupResponseSchema = Type.Object(
  {},
  { ref: 'DeletePackagingGroupResponse' },
)

export type DeletePackagingGroupResponse = Static<typeof DeletePackagingGroupResponseSchema>

export const DescribeAssetResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the Asset.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the Asset was initially submitted for Ingest.' }),
      ]),
    ),
    EgressEndpoints: Type.Optional(
      Type.Intersect([
        ListOfEgressEndpointSchema,
        Type.Any({ description: 'The list of egress endpoints available for the Asset.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the Asset.' }),
      ]),
    ),
    PackagingGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the PackagingGroup for the Asset.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource ID to include in SPEKE key requests.' }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ARN of the source object in S3.' })]),
    ),
    SourceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IAM role_arn used to access the source S3 bucket.' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'DescribeAssetResponse' },
)

export type DescribeAssetResponse = Static<typeof DescribeAssetResponseSchema>

export const DescribePackagingConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the PackagingConfiguration.' }),
      ]),
    ),
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingConfiguration was created.' }),
      ]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the PackagingConfiguration.' }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    PackagingGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of a PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'DescribePackagingConfigurationResponse' },
)

export type DescribePackagingConfigurationResponse = Static<
  typeof DescribePackagingConfigurationResponseSchema
>

export const DescribePackagingGroupResponseSchema = Type.Object(
  {
    ApproximateAssetCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The approximate asset count of the PackagingGroup.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the PackagingGroup.' })]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingGroup was created.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The fully qualified domain name for Assets in the PackagingGroup.',
        }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'DescribePackagingGroupResponse' },
)

export type DescribePackagingGroupResponse = Static<typeof DescribePackagingGroupResponseSchema>

export const AssetShallowSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the Asset.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the Asset was initially submitted for Ingest.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the Asset.' }),
      ]),
    ),
    PackagingGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the PackagingGroup for the Asset.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource ID to include in SPEKE key requests.' }),
      ]),
    ),
    SourceArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ARN of the source object in S3.' })]),
    ),
    SourceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IAM role ARN used to access the source S3 bucket.' }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'AssetShallow', description: 'A MediaPackage VOD Asset resource.' },
)

export type AssetShallow = Static<typeof AssetShallowSchema>

export const ListOfAssetShallowSchema = Type.Array(AssetShallowSchema, {
  ref: '__listOfAssetShallow',
})

export type ListOfAssetShallow = Static<typeof ListOfAssetShallowSchema>

export const ListAssetsResponseSchema = Type.Object(
  {
    Assets: Type.Optional(
      Type.Intersect([
        ListOfAssetShallowSchema,
        Type.Any({ description: 'A list of MediaPackage VOD Asset resources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token that can be used to resume pagination from the end of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssetsResponse' },
)

export type ListAssetsResponse = Static<typeof ListAssetsResponseSchema>

export const PackagingConfigurationSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the PackagingConfiguration.' }),
      ]),
    ),
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingConfiguration was created.' }),
      ]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the PackagingConfiguration.' }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    PackagingGroupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of a PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  {
    ref: 'PackagingConfiguration',
    description: 'A MediaPackage VOD PackagingConfiguration resource.',
  },
)

export type PackagingConfiguration = Static<typeof PackagingConfigurationSchema>

export const ListOfPackagingConfigurationSchema = Type.Array(PackagingConfigurationSchema, {
  ref: '__listOfPackagingConfiguration',
})

export type ListOfPackagingConfiguration = Static<typeof ListOfPackagingConfigurationSchema>

export const ListPackagingConfigurationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token that can be used to resume pagination from the end of the collection.',
        }),
      ]),
    ),
    PackagingConfigurations: Type.Optional(
      Type.Intersect([
        ListOfPackagingConfigurationSchema,
        Type.Any({ description: 'A list of MediaPackage VOD PackagingConfiguration resources.' }),
      ]),
    ),
  },
  { ref: 'ListPackagingConfigurationsResponse' },
)

export type ListPackagingConfigurationsResponse = Static<
  typeof ListPackagingConfigurationsResponseSchema
>

export const PackagingGroupSchema = Type.Object(
  {
    ApproximateAssetCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The approximate asset count of the PackagingGroup.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the PackagingGroup.' })]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingGroup was created.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The fully qualified domain name for Assets in the PackagingGroup.',
        }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'PackagingGroup', description: 'A MediaPackage VOD PackagingGroup resource.' },
)

export type PackagingGroup = Static<typeof PackagingGroupSchema>

export const ListOfPackagingGroupSchema = Type.Array(PackagingGroupSchema, {
  ref: '__listOfPackagingGroup',
})

export type ListOfPackagingGroup = Static<typeof ListOfPackagingGroupSchema>

export const ListPackagingGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token that can be used to resume pagination from the end of the collection.',
        }),
      ]),
    ),
    PackagingGroups: Type.Optional(
      Type.Intersect([
        ListOfPackagingGroupSchema,
        Type.Any({ description: 'A list of MediaPackage VOD PackagingGroup resources.' }),
      ]),
    ),
  },
  { ref: 'ListPackagingGroupsResponse' },
)

export type ListPackagingGroupsResponse = Static<typeof ListPackagingGroupsResponseSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: '__mapOf__string',
})

export type MapOfString = Static<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'A collection of tags associated with a resource' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const UpdatePackagingGroupResponseSchema = Type.Object(
  {
    ApproximateAssetCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The approximate asset count of the PackagingGroup.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the PackagingGroup.' })]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the PackagingGroup was created.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The fully qualified domain name for Assets in the PackagingGroup.',
        }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the PackagingGroup.' })]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'UpdatePackagingGroupResponse' },
)

export type UpdatePackagingGroupResponse = Static<typeof UpdatePackagingGroupResponseSchema>

export const ConfigureLogsRequestSchema = Type.Object(
  { EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])) },
  { ref: 'ConfigureLogsRequest', description: 'The option to configure log subscription.' },
)

export type ConfigureLogsRequest = Static<typeof ConfigureLogsRequestSchema>

export const CreateAssetRequestSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the Asset.' }),
    ]),
    PackagingGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the PackagingGroup for the Asset.' }),
    ]),
    ResourceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource ID to include in SPEKE key requests.' }),
      ]),
    ),
    SourceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'ARN of the source object in S3.' }),
    ]),
    SourceRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IAM role ARN used to access the source S3 bucket.' }),
    ]),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'CreateAssetRequest', description: 'A new MediaPackage VOD Asset configuration.' },
)

export type CreateAssetRequest = Static<typeof CreateAssetRequestSchema>

export const CreatePackagingConfigurationRequestSchema = Type.Object(
  {
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the PackagingConfiguration.' }),
    ]),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    PackagingGroupId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of a PackagingGroup.' }),
    ]),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  {
    ref: 'CreatePackagingConfigurationRequest',
    description: 'A new MediaPackage VOD PackagingConfiguration resource configuration.',
  },
)

export type CreatePackagingConfigurationRequest = Static<
  typeof CreatePackagingConfigurationRequestSchema
>

export const CreatePackagingGroupRequestSchema = Type.Object(
  {
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    Id: Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the PackagingGroup.' })]),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  {
    ref: 'CreatePackagingGroupRequest',
    description: 'A new MediaPackage VOD PackagingGroup resource configuration.',
  },
)

export type CreatePackagingGroupRequest = Static<typeof CreatePackagingGroupRequestSchema>

export const DeleteAssetRequestSchema = Type.Object({}, { ref: 'DeleteAssetRequest' })

export type DeleteAssetRequest = Static<typeof DeleteAssetRequestSchema>

export const DeletePackagingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeletePackagingConfigurationRequest' },
)

export type DeletePackagingConfigurationRequest = Static<
  typeof DeletePackagingConfigurationRequestSchema
>

export const DeletePackagingGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeletePackagingGroupRequest' },
)

export type DeletePackagingGroupRequest = Static<typeof DeletePackagingGroupRequestSchema>

export const DescribeAssetRequestSchema = Type.Object({}, { ref: 'DescribeAssetRequest' })

export type DescribeAssetRequest = Static<typeof DescribeAssetRequestSchema>

export const DescribePackagingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribePackagingConfigurationRequest' },
)

export type DescribePackagingConfigurationRequest = Static<
  typeof DescribePackagingConfigurationRequestSchema
>

export const DescribePackagingGroupRequestSchema = Type.Object(
  {},
  { ref: 'DescribePackagingGroupRequest' },
)

export type DescribePackagingGroupRequest = Static<typeof DescribePackagingGroupRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAssetsRequestSchema = Type.Object({}, { ref: 'ListAssetsRequest' })

export type ListAssetsRequest = Static<typeof ListAssetsRequestSchema>

export const ListPackagingConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListPackagingConfigurationsRequest' },
)

export type ListPackagingConfigurationsRequest = Static<
  typeof ListPackagingConfigurationsRequestSchema
>

export const ListPackagingGroupsRequestSchema = Type.Object(
  {},
  { ref: 'ListPackagingGroupsRequest' },
)

export type ListPackagingGroupsRequest = Static<typeof ListPackagingGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      MapOfStringSchema,
      Type.Any({ description: 'A collection of tags associated with a resource' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdatePackagingGroupRequestSchema = Type.Object(
  { Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])) },
  {
    ref: 'UpdatePackagingGroupRequest',
    description: 'A MediaPackage VOD PackagingGroup resource configuration.',
  },
)

export type UpdatePackagingGroupRequest = Static<typeof UpdatePackagingGroupRequestSchema>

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
