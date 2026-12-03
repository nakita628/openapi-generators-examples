import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const AuthorizationSchema = z
  .object({
    CdnIdentifierSecret: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
        }),
    ),
    SecretsRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
        }),
    ),
  })
  .meta({ description: 'CDN Authorization credentials' })

export type Authorization = z.infer<typeof AuthorizationSchema>

export const EgressAccessLogsSchema = z
  .object({
    LogGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'Customize the log group name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Configure egress access logging.' })

export type EgressAccessLogs = z.infer<typeof EgressAccessLogsSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'A collection of tags associated with a resource' })

export type Tags = z.infer<typeof TagsSchema>

export const ConfigureLogsResponseSchema = z.object({
  Arn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the PackagingGroup.' }))
    .exactOptional(),
  Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the PackagingGroup was created.' }),
    )
    .exactOptional(),
  DomainName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The fully qualified domain name for Assets in the PackagingGroup.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the PackagingGroup.' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type ConfigureLogsResponse = z.infer<typeof ConfigureLogsResponseSchema>

export const UnprocessableEntityExceptionSchema = z.any()

export type UnprocessableEntityException = z.infer<typeof UnprocessableEntityExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const EgressEndpointSchema = z
  .object({
    PackagingConfigurationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the PackagingConfiguration being applied to the Asset.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The current processing status of the asset used for the packaging configuration. The status can be either QUEUED, PROCESSING, PLAYABLE, or FAILED. Status information won't be available for most assets ingested before 2021-09-30.",
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of the parent manifest for the repackaged Asset.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The endpoint URL used to access an Asset using one PackagingConfiguration.',
  })

export type EgressEndpoint = z.infer<typeof EgressEndpointSchema>

export const ListOfEgressEndpointSchema = z.array(EgressEndpointSchema)

export type ListOfEgressEndpoint = z.infer<typeof ListOfEgressEndpointSchema>

export const CreateAssetResponseSchema = z.object({
  Arn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the Asset.' }))
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the Asset was initially submitted for Ingest.' }),
    )
    .exactOptional(),
  EgressEndpoints: z
    .intersection(
      ListOfEgressEndpointSchema,
      z.any().meta({ description: 'The list of egress endpoints available for the Asset.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Asset.' }),
    )
    .exactOptional(),
  PackagingGroupId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the PackagingGroup for the Asset.' }),
    )
    .exactOptional(),
  ResourceId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The resource ID to include in SPEKE key requests.' }),
    )
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'ARN of the source object in S3.' }))
    .exactOptional(),
  SourceRoleArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The IAM role_arn used to access the source S3 bucket.' }),
    )
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type CreateAssetResponse = z.infer<typeof CreateAssetResponseSchema>

export const PresetSpeke20AudioSchema = z.enum([
  'PRESET-AUDIO-1',
  'PRESET-AUDIO-2',
  'PRESET-AUDIO-3',
  'SHARED',
  'UNENCRYPTED',
])

export type PresetSpeke20Audio = z.infer<typeof PresetSpeke20AudioSchema>

export const PresetSpeke20VideoSchema = z.enum([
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
])

export type PresetSpeke20Video = z.infer<typeof PresetSpeke20VideoSchema>

export const EncryptionContractConfigurationSchema = z
  .object({
    PresetSpeke20Audio: z.intersection(
      PresetSpeke20AudioSchema,
      z.any().meta({ description: 'A collection of audio encryption presets.' }),
    ),
    PresetSpeke20Video: z.intersection(
      PresetSpeke20VideoSchema,
      z.any().meta({ description: 'A collection of video encryption presets.' }),
    ),
  })
  .meta({
    description:
      'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  })

export type EncryptionContractConfiguration = z.infer<typeof EncryptionContractConfigurationSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const SpekeKeyProviderSchema = z
  .object({
    EncryptionContractConfiguration: z
      .intersection(EncryptionContractConfigurationSchema, z.any())
      .exactOptional(),
    RoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon Resource Name (ARN) of an IAM role that AWS Elemental\nMediaPackage will assume when accessing the key provider service.\n',
        }),
    ),
    SystemIds: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'The system IDs to include in key requests.' }),
    ),
    Url: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The URL of the external key provider service.' }),
    ),
  })
  .meta({
    description:
      'A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.',
  })

export type SpekeKeyProvider = z.infer<typeof SpekeKeyProviderSchema>

export const CmafEncryptionSchema = z
  .object({
    ConstantInitializationVector: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "An optional 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting blocks. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).",
          }),
      )
      .exactOptional(),
    SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()),
  })
  .meta({ description: 'A CMAF encryption configuration.' })

export type CmafEncryption = z.infer<typeof CmafEncryptionSchema>

export const AdMarkersSchema = z.enum(['NONE', 'SCTE35_ENHANCED', 'PASSTHROUGH'])

export type AdMarkers = z.infer<typeof AdMarkersSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const StreamOrderSchema = z.enum([
  'ORIGINAL',
  'VIDEO_BITRATE_ASCENDING',
  'VIDEO_BITRATE_DESCENDING',
])

export type StreamOrder = z.infer<typeof StreamOrderSchema>

export const StreamSelectionSchema = z
  .object({
    MaxVideoBitsPerSecond: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum video bitrate (bps) to include in output.' }),
      )
      .exactOptional(),
    MinVideoBitsPerSecond: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The minimum video bitrate (bps) to include in output.' }),
      )
      .exactOptional(),
    StreamOrder: z
      .intersection(
        StreamOrderSchema,
        z
          .any()
          .meta({ description: 'A directive that determines the order of streams in the output.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A StreamSelection configuration.' })

export type StreamSelection = z.infer<typeof StreamSelectionSchema>

export const HlsManifestSchema = z
  .object({
    AdMarkers: z
      .intersection(
        AdMarkersSchema,
        z
          .any()
          .meta({
            description:
              'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n',
          }),
      )
      .exactOptional(),
    IncludeIframeOnlyStream: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'When enabled, an I-Frame only stream will be included in the output.',
          }),
      )
      .exactOptional(),
    ManifestName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An optional string to include in the name of the manifest.' }),
      )
      .exactOptional(),
    ProgramDateTimeIntervalSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
          }),
      )
      .exactOptional(),
    RepeatExtXKey: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'When enabled, the EXT-X-KEY tag will be repeated in output manifests.',
          }),
      )
      .exactOptional(),
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'An HTTP Live Streaming (HLS) manifest configuration.' })

export type HlsManifest = z.infer<typeof HlsManifestSchema>

export const ListOfHlsManifestSchema = z.array(HlsManifestSchema)

export type ListOfHlsManifest = z.infer<typeof ListOfHlsManifestSchema>

export const CmafPackageSchema = z
  .object({
    Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
    HlsManifests: z.intersection(
      ListOfHlsManifestSchema,
      z.any().meta({ description: 'A list of HLS manifest configurations.' }),
    ),
    IncludeEncoderConfigurationInSegments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
          }),
      )
      .exactOptional(),
    SegmentDurationSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A CMAF packaging configuration.' })

export type CmafPackage = z.infer<typeof CmafPackageSchema>

export const ManifestLayoutSchema = z.enum(['FULL', 'COMPACT'])

export type ManifestLayout = z.infer<typeof ManifestLayoutSchema>

export const ProfileSchema = z.enum(['NONE', 'HBBTV_1_5'])

export type Profile = z.infer<typeof ProfileSchema>

export const ScteMarkersSourceSchema = z.enum(['SEGMENTS', 'MANIFEST'])

export type ScteMarkersSource = z.infer<typeof ScteMarkersSourceSchema>

export const DashManifestSchema = z
  .object({
    ManifestLayout: z
      .intersection(
        ManifestLayoutSchema,
        z
          .any()
          .meta({
            description:
              'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
          }),
      )
      .exactOptional(),
    ManifestName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An optional string to include in the name of the manifest.' }),
      )
      .exactOptional(),
    MinBufferTimeSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
          }),
      )
      .exactOptional(),
    Profile: z
      .intersection(
        ProfileSchema,
        z
          .any()
          .meta({
            description:
              'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled.',
          }),
      )
      .exactOptional(),
    ScteMarkersSource: z
      .intersection(
        ScteMarkersSourceSchema,
        z
          .any()
          .meta({
            description:
              'The source of scte markers used. When set to SEGMENTS, the scte markers are sourced from the segments of the ingested content. When set to MANIFEST, the scte markers are sourced from the manifest of the ingested content.',
          }),
      )
      .exactOptional(),
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A DASH manifest configuration.' })

export type DashManifest = z.infer<typeof DashManifestSchema>

export const ListOfDashManifestSchema = z.array(DashManifestSchema)

export type ListOfDashManifest = z.infer<typeof ListOfDashManifestSchema>

export const DashEncryptionSchema = z
  .object({ SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()) })
  .meta({ description: 'A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.' })

export type DashEncryption = z.infer<typeof DashEncryptionSchema>

export const PeriodTriggersElementSchema = z.literal('ADS')

export type PeriodTriggersElement = z.infer<typeof PeriodTriggersElementSchema>

export const ListOfPeriodTriggersElementSchema = z.array(PeriodTriggersElementSchema)

export type ListOfPeriodTriggersElement = z.infer<typeof ListOfPeriodTriggersElementSchema>

export const SegmentTemplateFormatSchema = z.enum([
  'NUMBER_WITH_TIMELINE',
  'TIME_WITH_TIMELINE',
  'NUMBER_WITH_DURATION',
])

export type SegmentTemplateFormat = z.infer<typeof SegmentTemplateFormatSchema>

export const DashPackageSchema = z
  .object({
    DashManifests: z.intersection(
      ListOfDashManifestSchema,
      z.any().meta({ description: 'A list of DASH manifest configurations.' }),
    ),
    Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
    IncludeEncoderConfigurationInSegments: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
          }),
      )
      .exactOptional(),
    IncludeIframeOnlyStream: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'When enabled, an I-Frame only stream will be included in the output.',
          }),
      )
      .exactOptional(),
    PeriodTriggers: z
      .intersection(
        ListOfPeriodTriggersElementSchema,
        z
          .any()
          .meta({
            description:
              'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
          }),
      )
      .exactOptional(),
    SegmentDurationSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
          }),
      )
      .exactOptional(),
    SegmentTemplateFormat: z
      .intersection(
        SegmentTemplateFormatSchema,
        z
          .any()
          .meta({
            description:
              'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.' })

export type DashPackage = z.infer<typeof DashPackageSchema>

export const EncryptionMethodSchema = z.enum(['AES_128', 'SAMPLE_AES'])

export type EncryptionMethod = z.infer<typeof EncryptionMethodSchema>

export const HlsEncryptionSchema = z
  .object({
    ConstantInitializationVector: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A constant initialization vector for encryption (optional).\nWhen not specified the initialization vector will be periodically rotated.\n',
          }),
      )
      .exactOptional(),
    EncryptionMethod: z
      .intersection(
        EncryptionMethodSchema,
        z.any().meta({ description: 'The encryption method to use.' }),
      )
      .exactOptional(),
    SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()),
  })
  .meta({ description: 'An HTTP Live Streaming (HLS) encryption configuration.' })

export type HlsEncryption = z.infer<typeof HlsEncryptionSchema>

export const HlsPackageSchema = z
  .object({
    Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
    HlsManifests: z.intersection(
      ListOfHlsManifestSchema,
      z.any().meta({ description: 'A list of HLS manifest configurations.' }),
    ),
    IncludeDvbSubtitles: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
          }),
      )
      .exactOptional(),
    SegmentDurationSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
          }),
      )
      .exactOptional(),
    UseAudioRenditionGroup: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When enabled, audio streams will be placed in rendition groups in the output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An HTTP Live Streaming (HLS) packaging configuration.' })

export type HlsPackage = z.infer<typeof HlsPackageSchema>

export const MssEncryptionSchema = z
  .object({ SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()) })
  .meta({ description: 'A Microsoft Smooth Streaming (MSS) encryption configuration.' })

export type MssEncryption = z.infer<typeof MssEncryptionSchema>

export const MssManifestSchema = z
  .object({
    ManifestName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An optional string to include in the name of the manifest.' }),
      )
      .exactOptional(),
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A Microsoft Smooth Streaming (MSS) manifest configuration.' })

export type MssManifest = z.infer<typeof MssManifestSchema>

export const ListOfMssManifestSchema = z.array(MssManifestSchema)

export type ListOfMssManifest = z.infer<typeof ListOfMssManifestSchema>

export const MssPackageSchema = z
  .object({
    Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
    MssManifests: z.intersection(
      ListOfMssManifestSchema,
      z.any().meta({ description: 'A list of MSS manifest configurations.' }),
    ),
    SegmentDurationSeconds: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' })

export type MssPackage = z.infer<typeof MssPackageSchema>

export const CreatePackagingConfigurationResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the PackagingConfiguration.' }),
    )
    .exactOptional(),
  CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the PackagingConfiguration was created.' }),
    )
    .exactOptional(),
  DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
  HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the PackagingConfiguration.' }),
    )
    .exactOptional(),
  MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
  PackagingGroupId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of a PackagingGroup.' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type CreatePackagingConfigurationResponse = z.infer<
  typeof CreatePackagingConfigurationResponseSchema
>

export const CreatePackagingGroupResponseSchema = z.object({
  Arn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the PackagingGroup.' }))
    .exactOptional(),
  Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the PackagingGroup was created.' }),
    )
    .exactOptional(),
  DomainName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The fully qualified domain name for Assets in the PackagingGroup.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the PackagingGroup.' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type CreatePackagingGroupResponse = z.infer<typeof CreatePackagingGroupResponseSchema>

export const DeleteAssetResponseSchema = z.object({})

export type DeleteAssetResponse = z.infer<typeof DeleteAssetResponseSchema>

export const DeletePackagingConfigurationResponseSchema = z.object({})

export type DeletePackagingConfigurationResponse = z.infer<
  typeof DeletePackagingConfigurationResponseSchema
>

export const DeletePackagingGroupResponseSchema = z.object({})

export type DeletePackagingGroupResponse = z.infer<typeof DeletePackagingGroupResponseSchema>

export const DescribeAssetResponseSchema = z.object({
  Arn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the Asset.' }))
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the Asset was initially submitted for Ingest.' }),
    )
    .exactOptional(),
  EgressEndpoints: z
    .intersection(
      ListOfEgressEndpointSchema,
      z.any().meta({ description: 'The list of egress endpoints available for the Asset.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Asset.' }),
    )
    .exactOptional(),
  PackagingGroupId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the PackagingGroup for the Asset.' }),
    )
    .exactOptional(),
  ResourceId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The resource ID to include in SPEKE key requests.' }),
    )
    .exactOptional(),
  SourceArn: z
    .intersection(StringSchema, z.any().meta({ description: 'ARN of the source object in S3.' }))
    .exactOptional(),
  SourceRoleArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The IAM role_arn used to access the source S3 bucket.' }),
    )
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type DescribeAssetResponse = z.infer<typeof DescribeAssetResponseSchema>

export const DescribePackagingConfigurationResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the PackagingConfiguration.' }),
    )
    .exactOptional(),
  CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the PackagingConfiguration was created.' }),
    )
    .exactOptional(),
  DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
  HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the PackagingConfiguration.' }),
    )
    .exactOptional(),
  MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
  PackagingGroupId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of a PackagingGroup.' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type DescribePackagingConfigurationResponse = z.infer<
  typeof DescribePackagingConfigurationResponseSchema
>

export const DescribePackagingGroupResponseSchema = z.object({
  ApproximateAssetCount: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The approximate asset count of the PackagingGroup.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the PackagingGroup.' }))
    .exactOptional(),
  Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the PackagingGroup was created.' }),
    )
    .exactOptional(),
  DomainName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The fully qualified domain name for Assets in the PackagingGroup.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the PackagingGroup.' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type DescribePackagingGroupResponse = z.infer<typeof DescribePackagingGroupResponseSchema>

export const AssetShallowSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the Asset.' }))
      .exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time the Asset was initially submitted for Ingest.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the Asset.' }),
      )
      .exactOptional(),
    PackagingGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the PackagingGroup for the Asset.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource ID to include in SPEKE key requests.' }),
      )
      .exactOptional(),
    SourceArn: z
      .intersection(StringSchema, z.any().meta({ description: 'ARN of the source object in S3.' }))
      .exactOptional(),
    SourceRoleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IAM role ARN used to access the source S3 bucket.' }),
      )
      .exactOptional(),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A MediaPackage VOD Asset resource.' })

export type AssetShallow = z.infer<typeof AssetShallowSchema>

export const ListOfAssetShallowSchema = z.array(AssetShallowSchema)

export type ListOfAssetShallow = z.infer<typeof ListOfAssetShallowSchema>

export const ListAssetsResponseSchema = z.object({
  Assets: z
    .intersection(
      ListOfAssetShallowSchema,
      z.any().meta({ description: 'A list of MediaPackage VOD Asset resources.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to resume pagination from the end of the collection.',
        }),
    )
    .exactOptional(),
})

export type ListAssetsResponse = z.infer<typeof ListAssetsResponseSchema>

export const PackagingConfigurationSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the PackagingConfiguration.' }),
      )
      .exactOptional(),
    CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time the PackagingConfiguration was created.' }),
      )
      .exactOptional(),
    DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
    HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the PackagingConfiguration.' }),
      )
      .exactOptional(),
    MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
    PackagingGroupId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of a PackagingGroup.' }))
      .exactOptional(),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A MediaPackage VOD PackagingConfiguration resource.' })

export type PackagingConfiguration = z.infer<typeof PackagingConfigurationSchema>

export const ListOfPackagingConfigurationSchema = z.array(PackagingConfigurationSchema)

export type ListOfPackagingConfiguration = z.infer<typeof ListOfPackagingConfigurationSchema>

export const ListPackagingConfigurationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to resume pagination from the end of the collection.',
        }),
    )
    .exactOptional(),
  PackagingConfigurations: z
    .intersection(
      ListOfPackagingConfigurationSchema,
      z.any().meta({ description: 'A list of MediaPackage VOD PackagingConfiguration resources.' }),
    )
    .exactOptional(),
})

export type ListPackagingConfigurationsResponse = z.infer<
  typeof ListPackagingConfigurationsResponseSchema
>

export const PackagingGroupSchema = z
  .object({
    ApproximateAssetCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The approximate asset count of the PackagingGroup.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the PackagingGroup.' }))
      .exactOptional(),
    Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time the PackagingGroup was created.' }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The fully qualified domain name for Assets in the PackagingGroup.',
          }),
      )
      .exactOptional(),
    EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the PackagingGroup.' }))
      .exactOptional(),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A MediaPackage VOD PackagingGroup resource.' })

export type PackagingGroup = z.infer<typeof PackagingGroupSchema>

export const ListOfPackagingGroupSchema = z.array(PackagingGroupSchema)

export type ListOfPackagingGroup = z.infer<typeof ListOfPackagingGroupSchema>

export const ListPackagingGroupsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to resume pagination from the end of the collection.',
        }),
    )
    .exactOptional(),
  PackagingGroups: z
    .intersection(
      ListOfPackagingGroupSchema,
      z.any().meta({ description: 'A list of MediaPackage VOD PackagingGroup resources.' }),
    )
    .exactOptional(),
})

export type ListPackagingGroupsResponse = z.infer<typeof ListPackagingGroupsResponseSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema)

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      MapOfStringSchema,
      z.any().meta({ description: 'A collection of tags associated with a resource' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const UpdatePackagingGroupResponseSchema = z.object({
  ApproximateAssetCount: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The approximate asset count of the PackagingGroup.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the PackagingGroup.' }))
    .exactOptional(),
  Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The time the PackagingGroup was created.' }),
    )
    .exactOptional(),
  DomainName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The fully qualified domain name for Assets in the PackagingGroup.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the PackagingGroup.' }))
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type UpdatePackagingGroupResponse = z.infer<typeof UpdatePackagingGroupResponseSchema>

export const ConfigureLogsRequestSchema = z
  .object({ EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional() })
  .meta({ description: 'The option to configure log subscription.' })

export type ConfigureLogsRequest = z.infer<typeof ConfigureLogsRequestSchema>

export const CreateAssetRequestSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Asset.' }),
    ),
    PackagingGroupId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the PackagingGroup for the Asset.' }),
    ),
    ResourceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource ID to include in SPEKE key requests.' }),
      )
      .exactOptional(),
    SourceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'ARN of the source object in S3.' }),
    ),
    SourceRoleArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The IAM role ARN used to access the source S3 bucket.' }),
    ),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A new MediaPackage VOD Asset configuration.' })

export type CreateAssetRequest = z.infer<typeof CreateAssetRequestSchema>

export const CreatePackagingConfigurationRequestSchema = z
  .object({
    CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
    DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
    HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the PackagingConfiguration.' }),
    ),
    MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
    PackagingGroupId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of a PackagingGroup.' }),
    ),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A new MediaPackage VOD PackagingConfiguration resource configuration.' })

export type CreatePackagingConfigurationRequest = z.infer<
  typeof CreatePackagingConfigurationRequestSchema
>

export const CreatePackagingGroupRequestSchema = z
  .object({
    Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
    EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the PackagingGroup.' }),
    ),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A new MediaPackage VOD PackagingGroup resource configuration.' })

export type CreatePackagingGroupRequest = z.infer<typeof CreatePackagingGroupRequestSchema>

export const DeleteAssetRequestSchema = z.object({})

export type DeleteAssetRequest = z.infer<typeof DeleteAssetRequestSchema>

export const DeletePackagingConfigurationRequestSchema = z.object({})

export type DeletePackagingConfigurationRequest = z.infer<
  typeof DeletePackagingConfigurationRequestSchema
>

export const DeletePackagingGroupRequestSchema = z.object({})

export type DeletePackagingGroupRequest = z.infer<typeof DeletePackagingGroupRequestSchema>

export const DescribeAssetRequestSchema = z.object({})

export type DescribeAssetRequest = z.infer<typeof DescribeAssetRequestSchema>

export const DescribePackagingConfigurationRequestSchema = z.object({})

export type DescribePackagingConfigurationRequest = z.infer<
  typeof DescribePackagingConfigurationRequestSchema
>

export const DescribePackagingGroupRequestSchema = z.object({})

export type DescribePackagingGroupRequest = z.infer<typeof DescribePackagingGroupRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAssetsRequestSchema = z.object({})

export type ListAssetsRequest = z.infer<typeof ListAssetsRequestSchema>

export const ListPackagingConfigurationsRequestSchema = z.object({})

export type ListPackagingConfigurationsRequest = z.infer<
  typeof ListPackagingConfigurationsRequestSchema
>

export const ListPackagingGroupsRequestSchema = z.object({})

export type ListPackagingGroupsRequest = z.infer<typeof ListPackagingGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    MapOfStringSchema,
    z.any().meta({ description: 'A collection of tags associated with a resource' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdatePackagingGroupRequestSchema = z
  .object({ Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional() })
  .meta({ description: 'A MediaPackage VOD PackagingGroup resource configuration.' })

export type UpdatePackagingGroupRequest = z.infer<typeof UpdatePackagingGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putPackagingGroupsIdConfigureLogsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    egressAccessLogs: z
      .object({
        LogGroupName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'Customize the log group name.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configure egress access logging.' })
      .exactOptional(),
  }),
  response: ConfigureLogsResponseSchema,
})

export const getPackagingGroupsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPackagingGroupsResponseSchema,
})

export const postPackagingGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authorization: z
      .object({
        CdnIdentifierSecret: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
              }),
          )
          .exactOptional(),
        SecretsRoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'CDN Authorization credentials' })
      .exactOptional(),
    egressAccessLogs: z
      .object({
        LogGroupName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'Customize the log group name.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configure egress access logging.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the PackagingGroup.' }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'A collection of tags associated with a resource' })
      .exactOptional(),
  }),
  response: CreatePackagingGroupResponseSchema,
})

export const getPackagingGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribePackagingGroupResponseSchema,
})

export const putPackagingGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authorization: z
      .object({
        CdnIdentifierSecret: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
              }),
          )
          .exactOptional(),
        SecretsRoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'CDN Authorization credentials' })
      .exactOptional(),
  }),
  response: UpdatePackagingGroupResponseSchema,
})

export const deletePackagingGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePackagingGroupResponseSchema,
})

export const getAssetsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    packagingGroupId: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAssetsResponseSchema,
})

export const postAssetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    id: z.string().meta({ description: 'The unique identifier for the Asset.' }),
    packagingGroupId: z
      .string()
      .meta({ description: 'The ID of the PackagingGroup for the Asset.' }),
    resourceId: z
      .string()
      .meta({ description: 'The resource ID to include in SPEKE key requests.' })
      .exactOptional(),
    sourceArn: z.string().meta({ description: 'ARN of the source object in S3.' }),
    sourceRoleArn: z
      .string()
      .meta({ description: 'The IAM role ARN used to access the source S3 bucket.' }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'A collection of tags associated with a resource' })
      .exactOptional(),
  }),
  response: CreateAssetResponseSchema,
})

export const getAssetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAssetResponseSchema,
})

export const deleteAssetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAssetResponseSchema,
})

export const getPackagingConfigurationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    packagingGroupId: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPackagingConfigurationsResponseSchema,
})

export const postPackagingConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    cmafPackage: z
      .object({
        Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
        HlsManifests: z
          .intersection(
            ListOfHlsManifestSchema,
            z.any().meta({ description: 'A list of HLS manifest configurations.' }),
          )
          .exactOptional(),
        IncludeEncoderConfigurationInSegments: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
              }),
          )
          .exactOptional(),
        SegmentDurationSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A CMAF packaging configuration.' })
      .exactOptional(),
    dashPackage: z
      .object({
        DashManifests: z
          .intersection(
            ListOfDashManifestSchema,
            z.any().meta({ description: 'A list of DASH manifest configurations.' }),
          )
          .exactOptional(),
        Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
        IncludeEncoderConfigurationInSegments: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
              }),
          )
          .exactOptional(),
        IncludeIframeOnlyStream: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'When enabled, an I-Frame only stream will be included in the output.',
              }),
          )
          .exactOptional(),
        PeriodTriggers: z
          .intersection(
            ListOfPeriodTriggersElementSchema,
            z
              .any()
              .meta({
                description:
                  'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
              }),
          )
          .exactOptional(),
        SegmentDurationSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
              }),
          )
          .exactOptional(),
        SegmentTemplateFormat: z
          .intersection(
            SegmentTemplateFormatSchema,
            z
              .any()
              .meta({
                description:
                  'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
      })
      .exactOptional(),
    hlsPackage: z
      .object({
        Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
        HlsManifests: z
          .intersection(
            ListOfHlsManifestSchema,
            z.any().meta({ description: 'A list of HLS manifest configurations.' }),
          )
          .exactOptional(),
        IncludeDvbSubtitles: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
              }),
          )
          .exactOptional(),
        SegmentDurationSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
              }),
          )
          .exactOptional(),
        UseAudioRenditionGroup: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'When enabled, audio streams will be placed in rendition groups in the output.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An HTTP Live Streaming (HLS) packaging configuration.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the PackagingConfiguration.' }),
    mssPackage: z
      .object({
        Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
        MssManifests: z
          .intersection(
            ListOfMssManifestSchema,
            z.any().meta({ description: 'A list of MSS manifest configurations.' }),
          )
          .exactOptional(),
        SegmentDurationSeconds: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' })
      .exactOptional(),
    packagingGroupId: z.string().meta({ description: 'The ID of a PackagingGroup.' }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'A collection of tags associated with a resource' })
      .exactOptional(),
  }),
  response: CreatePackagingConfigurationResponseSchema,
})

export const getPackagingConfigurationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribePackagingConfigurationResponseSchema,
})

export const deletePackagingConfigurationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePackagingConfigurationResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'A collection of tags associated with a resource' }),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
