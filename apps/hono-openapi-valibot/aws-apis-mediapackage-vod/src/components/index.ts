import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const AuthorizationSchema = v.pipe(
  v.pipe(
    v.object({
      CdnIdentifierSecret: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
          ),
        ),
      ]),
      SecretsRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
          ),
        ),
      ]),
    }),
    v.description('CDN Authorization credentials'),
  ),
  v.metadata({ ref: 'Authorization' }),
)

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const EgressAccessLogsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogGroupName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Customize the log group name.')),
        ]),
      }),
    ),
    v.description('Configure egress access logging.'),
  ),
  v.metadata({ ref: 'EgressAccessLogs' }),
)

export type EgressAccessLogs = v.InferOutput<typeof EgressAccessLogsSchema>

export const TagsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), StringSchema),
    v.description('A collection of tags associated with a resource'),
  ),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const ConfigureLogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the PackagingGroup.')),
      ]),
      Authorization: v.intersect([AuthorizationSchema, v.any()]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the PackagingGroup was created.')),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified domain name for Assets in the PackagingGroup.'),
        ),
      ]),
      EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'ConfigureLogsResponse' }),
)

export type ConfigureLogsResponse = v.InferOutput<typeof ConfigureLogsResponseSchema>

export const UnprocessableEntityExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnprocessableEntityException' }),
)

export type UnprocessableEntityException = v.InferOutput<typeof UnprocessableEntityExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const EgressEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PackagingConfigurationId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the PackagingConfiguration being applied to the Asset.'),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The current processing status of the asset used for the packaging configuration. The status can be either QUEUED, PROCESSING, PLAYABLE, or FAILED. Status information won't be available for most assets ingested before 2021-09-30.",
            ),
          ),
        ]),
        Url: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The URL of the parent manifest for the repackaged Asset.'),
          ),
        ]),
      }),
    ),
    v.description('The endpoint URL used to access an Asset using one PackagingConfiguration.'),
  ),
  v.metadata({ ref: 'EgressEndpoint' }),
)

export type EgressEndpoint = v.InferOutput<typeof EgressEndpointSchema>

export const ListOfEgressEndpointSchema = v.pipe(
  v.array(EgressEndpointSchema),
  v.metadata({ ref: '__listOfEgressEndpoint' }),
)

export type ListOfEgressEndpoint = v.InferOutput<typeof ListOfEgressEndpointSchema>

export const CreateAssetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the Asset.'))]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the Asset was initially submitted for Ingest.')),
      ]),
      EgressEndpoints: v.intersect([
        ListOfEgressEndpointSchema,
        v.pipe(v.any(), v.description('The list of egress endpoints available for the Asset.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the Asset.')),
      ]),
      PackagingGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup for the Asset.')),
      ]),
      ResourceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource ID to include in SPEKE key requests.')),
      ]),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('ARN of the source object in S3.')),
      ]),
      SourceRoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IAM role_arn used to access the source S3 bucket.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'CreateAssetResponse' }),
)

export type CreateAssetResponse = v.InferOutput<typeof CreateAssetResponseSchema>

export const PresetSpeke20AudioSchema = v.pipe(
  v.picklist(['PRESET-AUDIO-1', 'PRESET-AUDIO-2', 'PRESET-AUDIO-3', 'SHARED', 'UNENCRYPTED']),
  v.metadata({ ref: 'PresetSpeke20Audio' }),
)

export type PresetSpeke20Audio = v.InferOutput<typeof PresetSpeke20AudioSchema>

export const PresetSpeke20VideoSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'PresetSpeke20Video' }),
)

export type PresetSpeke20Video = v.InferOutput<typeof PresetSpeke20VideoSchema>

export const EncryptionContractConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      PresetSpeke20Audio: v.intersect([
        PresetSpeke20AudioSchema,
        v.pipe(v.any(), v.description('A collection of audio encryption presets.')),
      ]),
      PresetSpeke20Video: v.intersect([
        PresetSpeke20VideoSchema,
        v.pipe(v.any(), v.description('A collection of video encryption presets.')),
      ]),
    }),
    v.description(
      'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
    ),
  ),
  v.metadata({ ref: 'EncryptionContractConfiguration' }),
)

export type EncryptionContractConfiguration = v.InferOutput<
  typeof EncryptionContractConfigurationSchema
>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: '__listOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const SpekeKeyProviderSchema = v.pipe(
  v.pipe(
    v.object({
      EncryptionContractConfiguration: v.optional(
        v.intersect([EncryptionContractConfigurationSchema, v.any()]),
      ),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) of an IAM role that AWS Elemental\nMediaPackage will assume when accessing the key provider service.\n',
          ),
        ),
      ]),
      SystemIds: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('The system IDs to include in key requests.')),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of the external key provider service.')),
      ]),
    }),
    v.description(
      'A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.',
    ),
  ),
  v.metadata({ ref: 'SpekeKeyProvider' }),
)

export type SpekeKeyProvider = v.InferOutput<typeof SpekeKeyProviderSchema>

export const CmafEncryptionSchema = v.pipe(
  v.pipe(
    v.object({
      ConstantInitializationVector: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "An optional 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting blocks. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).",
            ),
          ),
        ]),
      ),
      SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]),
    }),
    v.description('A CMAF encryption configuration.'),
  ),
  v.metadata({ ref: 'CmafEncryption' }),
)

export type CmafEncryption = v.InferOutput<typeof CmafEncryptionSchema>

export const AdMarkersSchema = v.pipe(
  v.picklist(['NONE', 'SCTE35_ENHANCED', 'PASSTHROUGH']),
  v.metadata({ ref: 'AdMarkers' }),
)

export type AdMarkers = v.InferOutput<typeof AdMarkersSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: '__integer' }),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const StreamOrderSchema = v.pipe(
  v.picklist(['ORIGINAL', 'VIDEO_BITRATE_ASCENDING', 'VIDEO_BITRATE_DESCENDING']),
  v.metadata({ ref: 'StreamOrder' }),
)

export type StreamOrder = v.InferOutput<typeof StreamOrderSchema>

export const StreamSelectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaxVideoBitsPerSecond: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The maximum video bitrate (bps) to include in output.')),
        ]),
        MinVideoBitsPerSecond: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The minimum video bitrate (bps) to include in output.')),
        ]),
        StreamOrder: v.intersect([
          StreamOrderSchema,
          v.pipe(
            v.any(),
            v.description('A directive that determines the order of streams in the output.'),
          ),
        ]),
      }),
    ),
    v.description('A StreamSelection configuration.'),
  ),
  v.metadata({ ref: 'StreamSelection' }),
)

export type StreamSelection = v.InferOutput<typeof StreamSelectionSchema>

export const HlsManifestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdMarkers: v.intersect([
          AdMarkersSchema,
          v.pipe(
            v.any(),
            v.description(
              'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n',
            ),
          ),
        ]),
        IncludeIframeOnlyStream: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('When enabled, an I-Frame only stream will be included in the output.'),
          ),
        ]),
        ManifestName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('An optional string to include in the name of the manifest.'),
          ),
        ]),
        ProgramDateTimeIntervalSeconds: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
            ),
          ),
        ]),
        RepeatExtXKey: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('When enabled, the EXT-X-KEY tag will be repeated in output manifests.'),
          ),
        ]),
        StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
      }),
    ),
    v.description('An HTTP Live Streaming (HLS) manifest configuration.'),
  ),
  v.metadata({ ref: 'HlsManifest' }),
)

export type HlsManifest = v.InferOutput<typeof HlsManifestSchema>

export const ListOfHlsManifestSchema = v.pipe(
  v.array(HlsManifestSchema),
  v.metadata({ ref: '__listOfHlsManifest' }),
)

export type ListOfHlsManifest = v.InferOutput<typeof ListOfHlsManifestSchema>

export const CmafPackageSchema = v.pipe(
  v.pipe(
    v.object({
      Encryption: v.optional(v.intersect([CmafEncryptionSchema, v.any()])),
      HlsManifests: v.intersect([
        ListOfHlsManifestSchema,
        v.pipe(v.any(), v.description('A list of HLS manifest configurations.')),
      ]),
      IncludeEncoderConfigurationInSegments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
            ),
          ),
        ]),
      ),
      SegmentDurationSeconds: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
            ),
          ),
        ]),
      ),
    }),
    v.description('A CMAF packaging configuration.'),
  ),
  v.metadata({ ref: 'CmafPackage' }),
)

export type CmafPackage = v.InferOutput<typeof CmafPackageSchema>

export const ManifestLayoutSchema = v.pipe(
  v.picklist(['FULL', 'COMPACT']),
  v.metadata({ ref: 'ManifestLayout' }),
)

export type ManifestLayout = v.InferOutput<typeof ManifestLayoutSchema>

export const ProfileSchema = v.pipe(
  v.picklist(['NONE', 'HBBTV_1_5']),
  v.metadata({ ref: 'Profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const ScteMarkersSourceSchema = v.pipe(
  v.picklist(['SEGMENTS', 'MANIFEST']),
  v.metadata({ ref: 'ScteMarkersSource' }),
)

export type ScteMarkersSource = v.InferOutput<typeof ScteMarkersSourceSchema>

export const DashManifestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ManifestLayout: v.intersect([
          ManifestLayoutSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
            ),
          ),
        ]),
        ManifestName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('An optional string to include in the name of the manifest.'),
          ),
        ]),
        MinBufferTimeSeconds: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
            ),
          ),
        ]),
        Profile: v.intersect([
          ProfileSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled.',
            ),
          ),
        ]),
        ScteMarkersSource: v.intersect([
          ScteMarkersSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source of scte markers used. When set to SEGMENTS, the scte markers are sourced from the segments of the ingested content. When set to MANIFEST, the scte markers are sourced from the manifest of the ingested content.',
            ),
          ),
        ]),
        StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
      }),
    ),
    v.description('A DASH manifest configuration.'),
  ),
  v.metadata({ ref: 'DashManifest' }),
)

export type DashManifest = v.InferOutput<typeof DashManifestSchema>

export const ListOfDashManifestSchema = v.pipe(
  v.array(DashManifestSchema),
  v.metadata({ ref: '__listOfDashManifest' }),
)

export type ListOfDashManifest = v.InferOutput<typeof ListOfDashManifestSchema>

export const DashEncryptionSchema = v.pipe(
  v.pipe(
    v.object({ SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]) }),
    v.description('A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.'),
  ),
  v.metadata({ ref: 'DashEncryption' }),
)

export type DashEncryption = v.InferOutput<typeof DashEncryptionSchema>

export const PeriodTriggersElementSchema = v.pipe(
  v.literal('ADS'),
  v.metadata({ ref: '__PeriodTriggersElement' }),
)

export type PeriodTriggersElement = v.InferOutput<typeof PeriodTriggersElementSchema>

export const ListOfPeriodTriggersElementSchema = v.pipe(
  v.array(PeriodTriggersElementSchema),
  v.metadata({ ref: '__listOf__PeriodTriggersElement' }),
)

export type ListOfPeriodTriggersElement = v.InferOutput<typeof ListOfPeriodTriggersElementSchema>

export const SegmentTemplateFormatSchema = v.pipe(
  v.picklist(['NUMBER_WITH_TIMELINE', 'TIME_WITH_TIMELINE', 'NUMBER_WITH_DURATION']),
  v.metadata({ ref: 'SegmentTemplateFormat' }),
)

export type SegmentTemplateFormat = v.InferOutput<typeof SegmentTemplateFormatSchema>

export const DashPackageSchema = v.pipe(
  v.pipe(
    v.object({
      DashManifests: v.intersect([
        ListOfDashManifestSchema,
        v.pipe(v.any(), v.description('A list of DASH manifest configurations.')),
      ]),
      Encryption: v.optional(v.intersect([DashEncryptionSchema, v.any()])),
      IncludeEncoderConfigurationInSegments: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
            ),
          ),
        ]),
      ),
      IncludeIframeOnlyStream: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('When enabled, an I-Frame only stream will be included in the output.'),
          ),
        ]),
      ),
      PeriodTriggers: v.optional(
        v.intersect([
          ListOfPeriodTriggersElementSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
            ),
          ),
        ]),
      ),
      SegmentDurationSeconds: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
            ),
          ),
        ]),
      ),
      SegmentTemplateFormat: v.optional(
        v.intersect([
          SegmentTemplateFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
  ),
  v.metadata({ ref: 'DashPackage' }),
)

export type DashPackage = v.InferOutput<typeof DashPackageSchema>

export const EncryptionMethodSchema = v.pipe(
  v.picklist(['AES_128', 'SAMPLE_AES']),
  v.metadata({ ref: 'EncryptionMethod' }),
)

export type EncryptionMethod = v.InferOutput<typeof EncryptionMethodSchema>

export const HlsEncryptionSchema = v.pipe(
  v.pipe(
    v.object({
      ConstantInitializationVector: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A constant initialization vector for encryption (optional).\nWhen not specified the initialization vector will be periodically rotated.\n',
            ),
          ),
        ]),
      ),
      EncryptionMethod: v.optional(
        v.intersect([
          EncryptionMethodSchema,
          v.pipe(v.any(), v.description('The encryption method to use.')),
        ]),
      ),
      SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]),
    }),
    v.description('An HTTP Live Streaming (HLS) encryption configuration.'),
  ),
  v.metadata({ ref: 'HlsEncryption' }),
)

export type HlsEncryption = v.InferOutput<typeof HlsEncryptionSchema>

export const HlsPackageSchema = v.pipe(
  v.pipe(
    v.object({
      Encryption: v.optional(v.intersect([HlsEncryptionSchema, v.any()])),
      HlsManifests: v.intersect([
        ListOfHlsManifestSchema,
        v.pipe(v.any(), v.description('A list of HLS manifest configurations.')),
      ]),
      IncludeDvbSubtitles: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
            ),
          ),
        ]),
      ),
      SegmentDurationSeconds: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
            ),
          ),
        ]),
      ),
      UseAudioRenditionGroup: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'When enabled, audio streams will be placed in rendition groups in the output.',
            ),
          ),
        ]),
      ),
    }),
    v.description('An HTTP Live Streaming (HLS) packaging configuration.'),
  ),
  v.metadata({ ref: 'HlsPackage' }),
)

export type HlsPackage = v.InferOutput<typeof HlsPackageSchema>

export const MssEncryptionSchema = v.pipe(
  v.pipe(
    v.object({ SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]) }),
    v.description('A Microsoft Smooth Streaming (MSS) encryption configuration.'),
  ),
  v.metadata({ ref: 'MssEncryption' }),
)

export type MssEncryption = v.InferOutput<typeof MssEncryptionSchema>

export const MssManifestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ManifestName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('An optional string to include in the name of the manifest.'),
          ),
        ]),
        StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
      }),
    ),
    v.description('A Microsoft Smooth Streaming (MSS) manifest configuration.'),
  ),
  v.metadata({ ref: 'MssManifest' }),
)

export type MssManifest = v.InferOutput<typeof MssManifestSchema>

export const ListOfMssManifestSchema = v.pipe(
  v.array(MssManifestSchema),
  v.metadata({ ref: '__listOfMssManifest' }),
)

export type ListOfMssManifest = v.InferOutput<typeof ListOfMssManifestSchema>

export const MssPackageSchema = v.pipe(
  v.pipe(
    v.object({
      Encryption: v.optional(v.intersect([MssEncryptionSchema, v.any()])),
      MssManifests: v.intersect([
        ListOfMssManifestSchema,
        v.pipe(v.any(), v.description('A list of MSS manifest configurations.')),
      ]),
      SegmentDurationSeconds: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The duration (in seconds) of each segment.')),
        ]),
      ),
    }),
    v.description('A Microsoft Smooth Streaming (MSS) PackagingConfiguration.'),
  ),
  v.metadata({ ref: 'MssPackage' }),
)

export type MssPackage = v.InferOutput<typeof MssPackageSchema>

export const CreatePackagingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the PackagingConfiguration.')),
      ]),
      CmafPackage: v.intersect([CmafPackageSchema, v.any()]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the PackagingConfiguration was created.')),
      ]),
      DashPackage: v.intersect([DashPackageSchema, v.any()]),
      HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingConfiguration.')),
      ]),
      MssPackage: v.intersect([MssPackageSchema, v.any()]),
      PackagingGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of a PackagingGroup.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'CreatePackagingConfigurationResponse' }),
)

export type CreatePackagingConfigurationResponse = v.InferOutput<
  typeof CreatePackagingConfigurationResponseSchema
>

export const CreatePackagingGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the PackagingGroup.')),
      ]),
      Authorization: v.intersect([AuthorizationSchema, v.any()]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the PackagingGroup was created.')),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified domain name for Assets in the PackagingGroup.'),
        ),
      ]),
      EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'CreatePackagingGroupResponse' }),
)

export type CreatePackagingGroupResponse = v.InferOutput<typeof CreatePackagingGroupResponseSchema>

export const DeleteAssetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssetResponse' }),
)

export type DeleteAssetResponse = v.InferOutput<typeof DeleteAssetResponseSchema>

export const DeletePackagingConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePackagingConfigurationResponse' }),
)

export type DeletePackagingConfigurationResponse = v.InferOutput<
  typeof DeletePackagingConfigurationResponseSchema
>

export const DeletePackagingGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePackagingGroupResponse' }),
)

export type DeletePackagingGroupResponse = v.InferOutput<typeof DeletePackagingGroupResponseSchema>

export const DescribeAssetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the Asset.'))]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the Asset was initially submitted for Ingest.')),
      ]),
      EgressEndpoints: v.intersect([
        ListOfEgressEndpointSchema,
        v.pipe(v.any(), v.description('The list of egress endpoints available for the Asset.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the Asset.')),
      ]),
      PackagingGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup for the Asset.')),
      ]),
      ResourceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource ID to include in SPEKE key requests.')),
      ]),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('ARN of the source object in S3.')),
      ]),
      SourceRoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IAM role_arn used to access the source S3 bucket.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'DescribeAssetResponse' }),
)

export type DescribeAssetResponse = v.InferOutput<typeof DescribeAssetResponseSchema>

export const DescribePackagingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the PackagingConfiguration.')),
      ]),
      CmafPackage: v.intersect([CmafPackageSchema, v.any()]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the PackagingConfiguration was created.')),
      ]),
      DashPackage: v.intersect([DashPackageSchema, v.any()]),
      HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingConfiguration.')),
      ]),
      MssPackage: v.intersect([MssPackageSchema, v.any()]),
      PackagingGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of a PackagingGroup.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'DescribePackagingConfigurationResponse' }),
)

export type DescribePackagingConfigurationResponse = v.InferOutput<
  typeof DescribePackagingConfigurationResponseSchema
>

export const DescribePackagingGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApproximateAssetCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The approximate asset count of the PackagingGroup.')),
      ]),
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the PackagingGroup.')),
      ]),
      Authorization: v.intersect([AuthorizationSchema, v.any()]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the PackagingGroup was created.')),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified domain name for Assets in the PackagingGroup.'),
        ),
      ]),
      EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'DescribePackagingGroupResponse' }),
)

export type DescribePackagingGroupResponse = v.InferOutput<
  typeof DescribePackagingGroupResponseSchema
>

export const AssetShallowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the Asset.'))]),
        CreatedAt: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The time the Asset was initially submitted for Ingest.')),
        ]),
        Id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The unique identifier for the Asset.')),
        ]),
        PackagingGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the PackagingGroup for the Asset.')),
        ]),
        ResourceId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The resource ID to include in SPEKE key requests.')),
        ]),
        SourceArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('ARN of the source object in S3.')),
        ]),
        SourceRoleArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The IAM role ARN used to access the source S3 bucket.')),
        ]),
        Tags: v.intersect([TagsSchema, v.any()]),
      }),
    ),
    v.description('A MediaPackage VOD Asset resource.'),
  ),
  v.metadata({ ref: 'AssetShallow' }),
)

export type AssetShallow = v.InferOutput<typeof AssetShallowSchema>

export const ListOfAssetShallowSchema = v.pipe(
  v.array(AssetShallowSchema),
  v.metadata({ ref: '__listOfAssetShallow' }),
)

export type ListOfAssetShallow = v.InferOutput<typeof ListOfAssetShallowSchema>

export const ListAssetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Assets: v.intersect([
        ListOfAssetShallowSchema,
        v.pipe(v.any(), v.description('A list of MediaPackage VOD Asset resources.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that can be used to resume pagination from the end of the collection.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssetsResponse' }),
)

export type ListAssetsResponse = v.InferOutput<typeof ListAssetsResponseSchema>

export const PackagingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the PackagingConfiguration.')),
        ]),
        CmafPackage: v.intersect([CmafPackageSchema, v.any()]),
        CreatedAt: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The time the PackagingConfiguration was created.')),
        ]),
        DashPackage: v.intersect([DashPackageSchema, v.any()]),
        HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
        Id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the PackagingConfiguration.')),
        ]),
        MssPackage: v.intersect([MssPackageSchema, v.any()]),
        PackagingGroupId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of a PackagingGroup.')),
        ]),
        Tags: v.intersect([TagsSchema, v.any()]),
      }),
    ),
    v.description('A MediaPackage VOD PackagingConfiguration resource.'),
  ),
  v.metadata({ ref: 'PackagingConfiguration' }),
)

export type PackagingConfiguration = v.InferOutput<typeof PackagingConfigurationSchema>

export const ListOfPackagingConfigurationSchema = v.pipe(
  v.array(PackagingConfigurationSchema),
  v.metadata({ ref: '__listOfPackagingConfiguration' }),
)

export type ListOfPackagingConfiguration = v.InferOutput<typeof ListOfPackagingConfigurationSchema>

export const ListPackagingConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that can be used to resume pagination from the end of the collection.',
          ),
        ),
      ]),
      PackagingConfigurations: v.intersect([
        ListOfPackagingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('A list of MediaPackage VOD PackagingConfiguration resources.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPackagingConfigurationsResponse' }),
)

export type ListPackagingConfigurationsResponse = v.InferOutput<
  typeof ListPackagingConfigurationsResponseSchema
>

export const PackagingGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ApproximateAssetCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The approximate asset count of the PackagingGroup.')),
        ]),
        Arn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the PackagingGroup.')),
        ]),
        Authorization: v.intersect([AuthorizationSchema, v.any()]),
        CreatedAt: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The time the PackagingGroup was created.')),
        ]),
        DomainName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The fully qualified domain name for Assets in the PackagingGroup.'),
          ),
        ]),
        EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
        Id: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the PackagingGroup.')),
        ]),
        Tags: v.intersect([TagsSchema, v.any()]),
      }),
    ),
    v.description('A MediaPackage VOD PackagingGroup resource.'),
  ),
  v.metadata({ ref: 'PackagingGroup' }),
)

export type PackagingGroup = v.InferOutput<typeof PackagingGroupSchema>

export const ListOfPackagingGroupSchema = v.pipe(
  v.array(PackagingGroupSchema),
  v.metadata({ ref: '__listOfPackagingGroup' }),
)

export type ListOfPackagingGroup = v.InferOutput<typeof ListOfPackagingGroupSchema>

export const ListPackagingGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that can be used to resume pagination from the end of the collection.',
          ),
        ),
      ]),
      PackagingGroups: v.intersect([
        ListOfPackagingGroupSchema,
        v.pipe(v.any(), v.description('A list of MediaPackage VOD PackagingGroup resources.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPackagingGroupsResponse' }),
)

export type ListPackagingGroupsResponse = v.InferOutput<typeof ListPackagingGroupsResponseSchema>

export const MapOfStringSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: '__mapOf__string' }),
)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(v.any(), v.description('A collection of tags associated with a resource')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const UpdatePackagingGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApproximateAssetCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The approximate asset count of the PackagingGroup.')),
      ]),
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the PackagingGroup.')),
      ]),
      Authorization: v.intersect([AuthorizationSchema, v.any()]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time the PackagingGroup was created.')),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified domain name for Assets in the PackagingGroup.'),
        ),
      ]),
      EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup.')),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ ref: 'UpdatePackagingGroupResponse' }),
)

export type UpdatePackagingGroupResponse = v.InferOutput<typeof UpdatePackagingGroupResponseSchema>

export const ConfigureLogsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]) })),
    v.description('The option to configure log subscription.'),
  ),
  v.metadata({ ref: 'ConfigureLogsRequest' }),
)

export type ConfigureLogsRequest = v.InferOutput<typeof ConfigureLogsRequestSchema>

export const CreateAssetRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the Asset.')),
      ]),
      PackagingGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup for the Asset.')),
      ]),
      ResourceId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The resource ID to include in SPEKE key requests.')),
        ]),
      ),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('ARN of the source object in S3.')),
      ]),
      SourceRoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IAM role ARN used to access the source S3 bucket.')),
      ]),
      Tags: v.optional(v.intersect([TagsSchema, v.any()])),
    }),
    v.description('A new MediaPackage VOD Asset configuration.'),
  ),
  v.metadata({ ref: 'CreateAssetRequest' }),
)

export type CreateAssetRequest = v.InferOutput<typeof CreateAssetRequestSchema>

export const CreatePackagingConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CmafPackage: v.optional(v.intersect([CmafPackageSchema, v.any()])),
      DashPackage: v.optional(v.intersect([DashPackageSchema, v.any()])),
      HlsPackage: v.optional(v.intersect([HlsPackageSchema, v.any()])),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingConfiguration.')),
      ]),
      MssPackage: v.optional(v.intersect([MssPackageSchema, v.any()])),
      PackagingGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of a PackagingGroup.')),
      ]),
      Tags: v.optional(v.intersect([TagsSchema, v.any()])),
    }),
    v.description('A new MediaPackage VOD PackagingConfiguration resource configuration.'),
  ),
  v.metadata({ ref: 'CreatePackagingConfigurationRequest' }),
)

export type CreatePackagingConfigurationRequest = v.InferOutput<
  typeof CreatePackagingConfigurationRequestSchema
>

export const CreatePackagingGroupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Authorization: v.optional(v.intersect([AuthorizationSchema, v.any()])),
      EgressAccessLogs: v.optional(v.intersect([EgressAccessLogsSchema, v.any()])),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the PackagingGroup.')),
      ]),
      Tags: v.optional(v.intersect([TagsSchema, v.any()])),
    }),
    v.description('A new MediaPackage VOD PackagingGroup resource configuration.'),
  ),
  v.metadata({ ref: 'CreatePackagingGroupRequest' }),
)

export type CreatePackagingGroupRequest = v.InferOutput<typeof CreatePackagingGroupRequestSchema>

export const DeleteAssetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAssetRequest' }),
)

export type DeleteAssetRequest = v.InferOutput<typeof DeleteAssetRequestSchema>

export const DeletePackagingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePackagingConfigurationRequest' }),
)

export type DeletePackagingConfigurationRequest = v.InferOutput<
  typeof DeletePackagingConfigurationRequestSchema
>

export const DeletePackagingGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePackagingGroupRequest' }),
)

export type DeletePackagingGroupRequest = v.InferOutput<typeof DeletePackagingGroupRequestSchema>

export const DescribeAssetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeAssetRequest' }),
)

export type DescribeAssetRequest = v.InferOutput<typeof DescribeAssetRequestSchema>

export const DescribePackagingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribePackagingConfigurationRequest' }),
)

export type DescribePackagingConfigurationRequest = v.InferOutput<
  typeof DescribePackagingConfigurationRequestSchema
>

export const DescribePackagingGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribePackagingGroupRequest' }),
)

export type DescribePackagingGroupRequest = v.InferOutput<
  typeof DescribePackagingGroupRequestSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAssetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListAssetsRequest' }),
)

export type ListAssetsRequest = v.InferOutput<typeof ListAssetsRequestSchema>

export const ListPackagingConfigurationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPackagingConfigurationsRequest' }),
)

export type ListPackagingConfigurationsRequest = v.InferOutput<
  typeof ListPackagingConfigurationsRequestSchema
>

export const ListPackagingGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPackagingGroupsRequest' }),
)

export type ListPackagingGroupsRequest = v.InferOutput<typeof ListPackagingGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(v.any(), v.description('A collection of tags associated with a resource')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdatePackagingGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Authorization: v.intersect([AuthorizationSchema, v.any()]) })),
    v.description('A MediaPackage VOD PackagingGroup resource configuration.'),
  ),
  v.metadata({ ref: 'UpdatePackagingGroupRequest' }),
)

export type UpdatePackagingGroupRequest = v.InferOutput<typeof UpdatePackagingGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
