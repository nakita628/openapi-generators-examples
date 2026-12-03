import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const EgressAccessLogsSchema = z
  .object({
    LogGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'Customize the log group name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Configure egress access logging.' })

export type EgressAccessLogs = z.infer<typeof EgressAccessLogsSchema>

export const IngestEndpointSchema = z
  .object({
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The system generated unique identifier for the IngestEndpoint' }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The system generated password for ingest authentication.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ingest URL to which the source stream should be sent.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The system generated username for ingest authentication.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An endpoint for ingesting source content for a Channel.' })

export type IngestEndpoint = z.infer<typeof IngestEndpointSchema>

export const ListOfIngestEndpointSchema = z.array(IngestEndpointSchema)

export type ListOfIngestEndpoint = z.infer<typeof ListOfIngestEndpointSchema>

export const HlsIngestSchema = z
  .object({
    IngestEndpoints: z
      .intersection(
        ListOfIngestEndpointSchema,
        z
          .any()
          .meta({ description: 'A list of endpoints to which the source stream should be sent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An HTTP Live Streaming (HLS) ingest resource configuration.' })

export type HlsIngest = z.infer<typeof HlsIngestSchema>

export const IngressAccessLogsSchema = z
  .object({
    LogGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'Customize the log group name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Configure ingress access logging.' })

export type IngressAccessLogs = z.infer<typeof IngressAccessLogsSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'A collection of tags associated with a resource' })

export type Tags = z.infer<typeof TagsSchema>

export const ConfigureLogsResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the Channel was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the Channel.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  HlsIngest: z.intersection(HlsIngestSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the Channel.' }))
    .exactOptional(),
  IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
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

export const CreateChannelResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the Channel was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the Channel.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  HlsIngest: z.intersection(HlsIngestSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the Channel.' }))
    .exactOptional(),
  IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type CreateChannelResponse = z.infer<typeof CreateChannelResponseSchema>

export const S3DestinationSchema = z
  .object({
    BucketName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of an S3 bucket within which harvested content will be exported\n',
        }),
    ),
    ManifestKey: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
        }),
    ),
    RoleArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The IAM role used to write to the specified S3 bucket\n' }),
    ),
  })
  .meta({
    description:
      'Configuration parameters for where in an S3 bucket to place the harvested content\n',
  })

export type S3Destination = z.infer<typeof S3DestinationSchema>

export const StatusSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type Status = z.infer<typeof StatusSchema>

export const CreateHarvestJobResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the HarvestJob.\n' }),
    )
    .exactOptional(),
  ChannelId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The ID of the Channel that the HarvestJob will harvest from.\n' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the HarvestJob was submitted.\n' }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The end of the time-window which will be harvested.\n' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
        }),
    )
    .exactOptional(),
  OriginEndpointId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        }),
    )
    .exactOptional(),
  S3Destination: z.intersection(S3DestinationSchema, z.any()).exactOptional(),
  StartTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The start of the time-window which will be harvested.\n' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
        }),
    )
    .exactOptional(),
})

export type CreateHarvestJobResponse = z.infer<typeof CreateHarvestJobResponseSchema>

export const AuthorizationSchema = z
  .object({
    CdnIdentifierSecret: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
        }),
    ),
    SecretsRoleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
        }),
    ),
  })
  .meta({ description: 'CDN Authorization credentials' })

export type Authorization = z.infer<typeof AuthorizationSchema>

export const CmafEncryptionMethodSchema = z
  .enum(['SAMPLE_AES', 'AES_CTR'])
  .meta({ description: 'The encryption method to use.' })

export type CmafEncryptionMethod = z.infer<typeof CmafEncryptionMethodSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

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
      'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH or CMAF endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  })

export type EncryptionContractConfiguration = z.infer<typeof EncryptionContractConfigurationSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const SpekeKeyProviderSchema = z
  .object({
    CertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) of a Certificate Manager certificate\nthat MediaPackage will use for enforcing secure end-to-end data\ntransfer with the key provider service.\n',
          }),
      )
      .exactOptional(),
    EncryptionContractConfiguration: z
      .intersection(EncryptionContractConfigurationSchema, z.any())
      .exactOptional(),
    ResourceId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The resource ID to include in key requests.' }),
    ),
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
    EncryptionMethod: z.intersection(CmafEncryptionMethodSchema, z.any()).exactOptional(),
    KeyRotationIntervalSeconds: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Time (in seconds) between each encryption key rotation.' }),
      )
      .exactOptional(),
    SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()),
  })
  .meta({ description: 'A Common Media Application Format (CMAF) encryption configuration.' })

export type CmafEncryption = z.infer<typeof CmafEncryptionSchema>

export const AdMarkersSchema = z.enum(['NONE', 'SCTE35_ENHANCED', 'PASSTHROUGH', 'DATERANGE'])

export type AdMarkers = z.infer<typeof AdMarkersSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const PlaylistTypeSchema = z.enum(['NONE', 'EVENT', 'VOD'])

export type PlaylistType = z.infer<typeof PlaylistTypeSchema>

export const AdTriggersElementSchema = z.enum([
  'SPLICE_INSERT',
  'BREAK',
  'PROVIDER_ADVERTISEMENT',
  'DISTRIBUTOR_ADVERTISEMENT',
  'PROVIDER_PLACEMENT_OPPORTUNITY',
  'DISTRIBUTOR_PLACEMENT_OPPORTUNITY',
  'PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY',
  'DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY',
])

export type AdTriggersElement = z.infer<typeof AdTriggersElementSchema>

export const AdTriggersSchema = z
  .array(AdTriggersElementSchema)
  .meta({
    description:
      'A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no\nad markers are output.  Specify multiple items to create ad markers for all of the included\nmessage types.\n',
  })

export type AdTriggers = z.infer<typeof AdTriggersSchema>

export const AdsOnDeliveryRestrictionsSchema = z
  .enum(['NONE', 'RESTRICTED', 'UNRESTRICTED', 'BOTH'])
  .meta({
    description:
      'This setting allows the delivery restriction flags on SCTE-35 segmentation descriptors to\ndetermine whether a message signals an ad.  Choosing "NONE" means no SCTE-35 messages become\nads.  Choosing "RESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that\ncontain delivery restrictions will be treated as ads.  Choosing "UNRESTRICTED" means SCTE-35\nmessages of the types specified in AdTriggers that do not contain delivery restrictions will\nbe treated as ads.  Choosing "BOTH" means all SCTE-35 messages of the types specified in\nAdTriggers will be treated as ads.  Note that Splice Insert messages do not have these flags\nand are always treated as ads if specified in AdTriggers.\n',
  })

export type AdsOnDeliveryRestrictions = z.infer<typeof AdsOnDeliveryRestrictionsSchema>

export const HlsManifestSchema = z
  .object({
    AdMarkers: z
      .intersection(
        AdMarkersSchema,
        z
          .any()
          .meta({
            description:
              'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
        }),
    ),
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
        z
          .any()
          .meta({
            description:
              'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
          }),
      )
      .exactOptional(),
    PlaylistType: z
      .intersection(
        PlaylistTypeSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
          }),
      )
      .exactOptional(),
    PlaylistWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
    Url: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
      )
      .exactOptional(),
    AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
    AdsOnDeliveryRestrictions: z
      .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
      .exactOptional(),
  })
  .meta({ description: 'A HTTP Live Streaming (HLS) manifest configuration.' })

export type HlsManifest = z.infer<typeof HlsManifestSchema>

export const ListOfHlsManifestSchema = z.array(HlsManifestSchema)

export type ListOfHlsManifest = z.infer<typeof ListOfHlsManifestSchema>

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

export const CmafPackageSchema = z
  .object({
    Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
    HlsManifests: z
      .intersection(
        ListOfHlsManifestSchema,
        z.any().meta({ description: 'A list of HLS manifest configurations' }),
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
    SegmentPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
          }),
      )
      .exactOptional(),
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A Common Media Application Format (CMAF) packaging configuration.' })

export type CmafPackage = z.infer<typeof CmafPackageSchema>

export const DashEncryptionSchema = z
  .object({
    KeyRotationIntervalSeconds: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Time (in seconds) between each encryption key rotation.' }),
      )
      .exactOptional(),
    SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()),
  })
  .meta({ description: 'A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.' })

export type DashEncryption = z.infer<typeof DashEncryptionSchema>

export const ManifestLayoutSchema = z.enum(['FULL', 'COMPACT'])

export type ManifestLayout = z.infer<typeof ManifestLayoutSchema>

export const PeriodTriggersElementSchema = z.literal('ADS')

export type PeriodTriggersElement = z.infer<typeof PeriodTriggersElementSchema>

export const ListOfPeriodTriggersElementSchema = z.array(PeriodTriggersElementSchema)

export type ListOfPeriodTriggersElement = z.infer<typeof ListOfPeriodTriggersElementSchema>

export const ProfileSchema = z.enum(['NONE', 'HBBTV_1_5', 'HYBRIDCAST', 'DVB_DASH_2014'])

export type Profile = z.infer<typeof ProfileSchema>

export const SegmentTemplateFormatSchema = z.enum([
  'NUMBER_WITH_TIMELINE',
  'TIME_WITH_TIMELINE',
  'NUMBER_WITH_DURATION',
])

export type SegmentTemplateFormat = z.infer<typeof SegmentTemplateFormatSchema>

export const UtcTimingSchema = z.enum(['NONE', 'HTTP-HEAD', 'HTTP-ISO', 'HTTP-XSDATE'])

export type UtcTiming = z.infer<typeof UtcTimingSchema>

export const DashPackageSchema = z
  .object({
    AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
    AdsOnDeliveryRestrictions: z
      .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
      .exactOptional(),
    Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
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
    ManifestWindowSeconds: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Time window (in seconds) contained in each manifest.' }),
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
    MinUpdatePeriodSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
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
              'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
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
              'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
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
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
    SuggestedPresentationDelaySeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'Duration (in seconds) to delay live content before presentation.',
          }),
      )
      .exactOptional(),
    UtcTiming: z
      .intersection(
        UtcTimingSchema,
        z
          .any()
          .meta({
            description:
              'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
          }),
      )
      .exactOptional(),
    UtcTimingUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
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
    KeyRotationIntervalSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Interval (in seconds) between each encryption key rotation.' }),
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
    SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()),
  })
  .meta({ description: 'An HTTP Live Streaming (HLS) encryption configuration.' })

export type HlsEncryption = z.infer<typeof HlsEncryptionSchema>

export const HlsPackageSchema = z
  .object({
    AdMarkers: z
      .intersection(
        AdMarkersSchema,
        z
          .any()
          .meta({
            description:
              'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
          }),
      )
      .exactOptional(),
    AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
    AdsOnDeliveryRestrictions: z
      .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
      .exactOptional(),
    Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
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
    PlaylistType: z
      .intersection(
        PlaylistTypeSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
          }),
      )
      .exactOptional(),
    PlaylistWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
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

export const MssPackageSchema = z
  .object({
    Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
    ManifestWindowSeconds: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The time window (in seconds) contained in each manifest.' }),
      )
      .exactOptional(),
    SegmentDurationSeconds: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
      )
      .exactOptional(),
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' })

export type MssPackage = z.infer<typeof MssPackageSchema>

export const OriginationSchema = z.enum(['ALLOW', 'DENY'])

export type Origination = z.infer<typeof OriginationSchema>

export const CreateOriginEndpointResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
    )
    .exactOptional(),
  Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
  ChannelId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
    )
    .exactOptional(),
  CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the OriginEndpoint was created.' }),
    )
    .exactOptional(),
  DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the OriginEndpoint.' }),
    )
    .exactOptional(),
  HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the OriginEndpoint.' }))
    .exactOptional(),
  ManifestName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
    )
    .exactOptional(),
  MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
  Origination: z
    .intersection(
      OriginationSchema,
      z
        .any()
        .meta({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
    )
    .exactOptional(),
  StartoverWindowSeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
    )
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  TimeDelaySeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
    )
    .exactOptional(),
  Url: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
    )
    .exactOptional(),
  Whitelist: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
    )
    .exactOptional(),
})

export type CreateOriginEndpointResponse = z.infer<typeof CreateOriginEndpointResponseSchema>

export const HlsManifestCreateOrUpdateParametersSchema = z
  .object({
    AdMarkers: z
      .intersection(
        AdMarkersSchema,
        z
          .any()
          .meta({
            description:
              'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
          }),
      )
      .exactOptional(),
    AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
    AdsOnDeliveryRestrictions: z
      .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
        }),
    ),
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
        z
          .any()
          .meta({
            description:
              'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
          }),
      )
      .exactOptional(),
    PlaylistType: z
      .intersection(
        PlaylistTypeSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
          }),
      )
      .exactOptional(),
    PlaylistWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
  })
  .meta({ description: 'A HTTP Live Streaming (HLS) manifest configuration.' })

export type HlsManifestCreateOrUpdateParameters = z.infer<
  typeof HlsManifestCreateOrUpdateParametersSchema
>

export const ListOfHlsManifestCreateOrUpdateParametersSchema = z.array(
  HlsManifestCreateOrUpdateParametersSchema,
)

export type ListOfHlsManifestCreateOrUpdateParameters = z.infer<
  typeof ListOfHlsManifestCreateOrUpdateParametersSchema
>

export const DeleteChannelResponseSchema = z.object({})

export type DeleteChannelResponse = z.infer<typeof DeleteChannelResponseSchema>

export const DeleteOriginEndpointResponseSchema = z.object({})

export type DeleteOriginEndpointResponse = z.infer<typeof DeleteOriginEndpointResponseSchema>

export const DescribeChannelResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the Channel was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the Channel.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  HlsIngest: z.intersection(HlsIngestSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the Channel.' }))
    .exactOptional(),
  IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type DescribeChannelResponse = z.infer<typeof DescribeChannelResponseSchema>

export const DescribeHarvestJobResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the HarvestJob.\n' }),
    )
    .exactOptional(),
  ChannelId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The ID of the Channel that the HarvestJob will harvest from.\n' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the HarvestJob was submitted.\n' }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The end of the time-window which will be harvested.\n' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
        }),
    )
    .exactOptional(),
  OriginEndpointId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        }),
    )
    .exactOptional(),
  S3Destination: z.intersection(S3DestinationSchema, z.any()).exactOptional(),
  StartTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The start of the time-window which will be harvested.\n' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
        }),
    )
    .exactOptional(),
})

export type DescribeHarvestJobResponse = z.infer<typeof DescribeHarvestJobResponseSchema>

export const DescribeOriginEndpointResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
    )
    .exactOptional(),
  Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
  ChannelId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
    )
    .exactOptional(),
  CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the OriginEndpoint was created.' }),
    )
    .exactOptional(),
  DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the OriginEndpoint.' }),
    )
    .exactOptional(),
  HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the OriginEndpoint.' }))
    .exactOptional(),
  ManifestName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
    )
    .exactOptional(),
  MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
  Origination: z
    .intersection(
      OriginationSchema,
      z
        .any()
        .meta({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
    )
    .exactOptional(),
  StartoverWindowSeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
    )
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  TimeDelaySeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
    )
    .exactOptional(),
  Url: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
    )
    .exactOptional(),
  Whitelist: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
    )
    .exactOptional(),
})

export type DescribeOriginEndpointResponse = z.infer<typeof DescribeOriginEndpointResponseSchema>

export const ChannelSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time the Channel was created.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short text description of the Channel.' }),
      )
      .exactOptional(),
    EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
    HlsIngest: z.intersection(HlsIngestSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the Channel.' }))
      .exactOptional(),
    IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A Channel resource configuration.' })

export type Channel = z.infer<typeof ChannelSchema>

export const ListOfChannelSchema = z.array(ChannelSchema)

export type ListOfChannel = z.infer<typeof ListOfChannelSchema>

export const ListChannelsResponseSchema = z.object({
  Channels: z
    .intersection(ListOfChannelSchema, z.any().meta({ description: 'A list of Channel records.' }))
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

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const HarvestJobSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) assigned to the HarvestJob.\n' }),
      )
      .exactOptional(),
    ChannelId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the Channel that the HarvestJob will harvest from.\n' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time the HarvestJob was submitted.\n' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The end of the time-window which will be harvested.\n' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
          }),
      )
      .exactOptional(),
    OriginEndpointId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
          }),
      )
      .exactOptional(),
    S3Destination: z.intersection(S3DestinationSchema, z.any()).exactOptional(),
    StartTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The start of the time-window which will be harvested.\n' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A HarvestJob resource configuration' })

export type HarvestJob = z.infer<typeof HarvestJobSchema>

export const ListOfHarvestJobSchema = z.array(HarvestJobSchema)

export type ListOfHarvestJob = z.infer<typeof ListOfHarvestJobSchema>

export const ListHarvestJobsResponseSchema = z.object({
  HarvestJobs: z
    .intersection(
      ListOfHarvestJobSchema,
      z.any().meta({ description: 'A list of HarvestJob records.' }),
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

export type ListHarvestJobsResponse = z.infer<typeof ListHarvestJobsResponseSchema>

export const OriginEndpointSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
      )
      .exactOptional(),
    Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
    ChannelId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
      )
      .exactOptional(),
    CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time the OriginEndpoint was created.' }),
      )
      .exactOptional(),
    DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short text description of the OriginEndpoint.' }),
      )
      .exactOptional(),
    HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the OriginEndpoint.' }))
      .exactOptional(),
    ManifestName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
      )
      .exactOptional(),
    MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
    Origination: z
      .intersection(
        OriginationSchema,
        z
          .any()
          .meta({
            description:
              'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          }),
      )
      .exactOptional(),
    StartoverWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          }),
      )
      .exactOptional(),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
    TimeDelaySeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
      )
      .exactOptional(),
    Whitelist: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An OriginEndpoint resource configuration.' })

export type OriginEndpoint = z.infer<typeof OriginEndpointSchema>

export const ListOfOriginEndpointSchema = z.array(OriginEndpointSchema)

export type ListOfOriginEndpoint = z.infer<typeof ListOfOriginEndpointSchema>

export const ListOriginEndpointsResponseSchema = z.object({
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
  OriginEndpoints: z
    .intersection(
      ListOfOriginEndpointSchema,
      z.any().meta({ description: 'A list of OriginEndpoint records.' }),
    )
    .exactOptional(),
})

export type ListOriginEndpointsResponse = z.infer<typeof ListOriginEndpointsResponseSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema)

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z.intersection(MapOfStringSchema, z.any()).exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const RotateChannelCredentialsResponseSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time the Channel was created.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short text description of the Channel.' }),
      )
      .exactOptional(),
    EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
    HlsIngest: z.intersection(HlsIngestSchema, z.any()).exactOptional(),
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the Channel.' }))
      .exactOptional(),
    IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ deprecated: true })

export type RotateChannelCredentialsResponse = z.infer<
  typeof RotateChannelCredentialsResponseSchema
>

export const RotateIngestEndpointCredentialsResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the Channel was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the Channel.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  HlsIngest: z.intersection(HlsIngestSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the Channel.' }))
    .exactOptional(),
  IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type RotateIngestEndpointCredentialsResponse = z.infer<
  typeof RotateIngestEndpointCredentialsResponseSchema
>

export const UpdateChannelResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the Channel was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the Channel.' }),
    )
    .exactOptional(),
  EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
  HlsIngest: z.intersection(HlsIngestSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the Channel.' }))
    .exactOptional(),
  IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const UpdateOriginEndpointResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
    )
    .exactOptional(),
  Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
  ChannelId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
    )
    .exactOptional(),
  CmafPackage: z.intersection(CmafPackageSchema, z.any()).exactOptional(),
  CreatedAt: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time the OriginEndpoint was created.' }),
    )
    .exactOptional(),
  DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A short text description of the OriginEndpoint.' }),
    )
    .exactOptional(),
  HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
  Id: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the OriginEndpoint.' }))
    .exactOptional(),
  ManifestName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
    )
    .exactOptional(),
  MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
  Origination: z
    .intersection(
      OriginationSchema,
      z
        .any()
        .meta({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
    )
    .exactOptional(),
  StartoverWindowSeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
    )
    .exactOptional(),
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  TimeDelaySeconds: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
    )
    .exactOptional(),
  Url: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
    )
    .exactOptional(),
  Whitelist: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
    )
    .exactOptional(),
})

export type UpdateOriginEndpointResponse = z.infer<typeof UpdateOriginEndpointResponseSchema>

export const CmafPackageCreateOrUpdateParametersSchema = z
  .object({
    Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
    HlsManifests: z
      .intersection(
        ListOfHlsManifestCreateOrUpdateParametersSchema,
        z.any().meta({ description: 'A list of HLS manifest configurations' }),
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
    SegmentPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
          }),
      )
      .exactOptional(),
    StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A Common Media Application Format (CMAF) packaging configuration.' })

export type CmafPackageCreateOrUpdateParameters = z.infer<
  typeof CmafPackageCreateOrUpdateParametersSchema
>

export const ConfigureLogsRequestSchema = z
  .object({
    EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
    IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'the option to configure log subscription.' })

export type ConfigureLogsRequest = z.infer<typeof ConfigureLogsRequestSchema>

export const CreateChannelRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short text description of the Channel.' }),
      )
      .exactOptional(),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
        }),
    ),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'A new Channel configuration.' })

export type CreateChannelRequest = z.infer<typeof CreateChannelRequestSchema>

export const CreateHarvestJobRequestSchema = z
  .object({
    EndTime: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The end of the time-window which will be harvested\n' }),
    ),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
        }),
    ),
    OriginEndpointId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        }),
    ),
    S3Destination: z.intersection(S3DestinationSchema, z.any()),
    StartTime: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The start of the time-window which will be harvested\n' }),
    ),
  })
  .meta({ description: 'Configuration parameters used to create a new HarvestJob.' })

export type CreateHarvestJobRequest = z.infer<typeof CreateHarvestJobRequestSchema>

export const CreateOriginEndpointRequestSchema = z
  .object({
    Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
    ChannelId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
        }),
    ),
    CmafPackage: z.intersection(CmafPackageCreateOrUpdateParametersSchema, z.any()).exactOptional(),
    DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short text description of the OriginEndpoint.' }),
      )
      .exactOptional(),
    HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
        }),
    ),
    ManifestName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
          }),
      )
      .exactOptional(),
    MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
    Origination: z
      .intersection(
        OriginationSchema,
        z
          .any()
          .meta({
            description:
              'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          }),
      )
      .exactOptional(),
    StartoverWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          }),
      )
      .exactOptional(),
    Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
    TimeDelaySeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          }),
      )
      .exactOptional(),
    Whitelist: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters used to create a new OriginEndpoint.' })

export type CreateOriginEndpointRequest = z.infer<typeof CreateOriginEndpointRequestSchema>

export const DeleteChannelRequestSchema = z.object({})

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const DeleteOriginEndpointRequestSchema = z.object({})

export type DeleteOriginEndpointRequest = z.infer<typeof DeleteOriginEndpointRequestSchema>

export const DescribeChannelRequestSchema = z.object({})

export type DescribeChannelRequest = z.infer<typeof DescribeChannelRequestSchema>

export const DescribeHarvestJobRequestSchema = z.object({})

export type DescribeHarvestJobRequest = z.infer<typeof DescribeHarvestJobRequestSchema>

export const DescribeOriginEndpointRequestSchema = z.object({})

export type DescribeOriginEndpointRequest = z.infer<typeof DescribeOriginEndpointRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListChannelsRequestSchema = z.object({})

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const ListHarvestJobsRequestSchema = z.object({})

export type ListHarvestJobsRequest = z.infer<typeof ListHarvestJobsRequestSchema>

export const ListOriginEndpointsRequestSchema = z.object({})

export type ListOriginEndpointsRequest = z.infer<typeof ListOriginEndpointsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RotateChannelCredentialsRequestSchema = z.object({}).meta({ deprecated: true })

export type RotateChannelCredentialsRequest = z.infer<typeof RotateChannelCredentialsRequestSchema>

export const RotateIngestEndpointCredentialsRequestSchema = z.object({})

export type RotateIngestEndpointCredentialsRequest = z.infer<
  typeof RotateIngestEndpointCredentialsRequestSchema
>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(MapOfStringSchema, z.any()),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short text description of the Channel.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters used to update the Channel.' })

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

export const UpdateOriginEndpointRequestSchema = z
  .object({
    Authorization: z.intersection(AuthorizationSchema, z.any()).exactOptional(),
    CmafPackage: z.intersection(CmafPackageCreateOrUpdateParametersSchema, z.any()).exactOptional(),
    DashPackage: z.intersection(DashPackageSchema, z.any()).exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A short text description of the OriginEndpoint.' }),
      )
      .exactOptional(),
    HlsPackage: z.intersection(HlsPackageSchema, z.any()).exactOptional(),
    ManifestName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A short string that will be appended to the end of the Endpoint URL.',
          }),
      )
      .exactOptional(),
    MssPackage: z.intersection(MssPackageSchema, z.any()).exactOptional(),
    Origination: z
      .intersection(
        OriginationSchema,
        z
          .any()
          .meta({
            description:
              'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          }),
      )
      .exactOptional(),
    StartoverWindowSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          }),
      )
      .exactOptional(),
    TimeDelaySeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          }),
      )
      .exactOptional(),
    Whitelist: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters used to update an existing OriginEndpoint.' })

export type UpdateOriginEndpointRequest = z.infer<typeof UpdateOriginEndpointRequestSchema>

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

export const putChannelsIdConfigureLogsHandler = defineHandler({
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
    ingressAccessLogs: z
      .object({
        LogGroupName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'Customize the log group name.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configure ingress access logging.' })
      .exactOptional(),
  }),
  response: ConfigureLogsResponseSchema,
})

export const getChannelsHandler = defineHandler({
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
  response: ListChannelsResponseSchema,
})

export const postChannelsHandler = defineHandler({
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
    description: z
      .string()
      .meta({ description: 'A short text description of the Channel.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
      }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'A collection of tags associated with a resource' })
      .exactOptional(),
  }),
  response: CreateChannelResponseSchema,
})

export const getChannelsIdHandler = defineHandler({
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
  response: DescribeChannelResponseSchema,
})

export const putChannelsIdHandler = defineHandler({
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
    description: z
      .string()
      .meta({ description: 'A short text description of the Channel.' })
      .exactOptional(),
  }),
  response: UpdateChannelResponseSchema,
})

export const deleteChannelsIdHandler = defineHandler({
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
  response: DeleteChannelResponseSchema,
})

export const putChannelsIdCredentialsHandler = defineHandler({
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
  response: RotateChannelCredentialsResponseSchema,
})

export const putChannelsIdIngestEndpointsIngestEndpointIdCredentialsHandler = defineHandler({
  param: z.object({ id: z.string(), ingest_endpoint_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RotateIngestEndpointCredentialsResponseSchema,
})

export const getHarvestJobsHandler = defineHandler({
  query: z.object({
    includeChannelId: z.string().exactOptional(),
    includeStatus: z.string().exactOptional(),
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
  response: ListHarvestJobsResponseSchema,
})

export const postHarvestJobsHandler = defineHandler({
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
    endTime: z
      .string()
      .meta({ description: 'The end of the time-window which will be harvested\n' }),
    id: z
      .string()
      .meta({
        description:
          'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
      }),
    originEndpointId: z
      .string()
      .meta({
        description:
          'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
      }),
    s3Destination: z
      .object({
        BucketName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of an S3 bucket within which harvested content will be exported\n',
              }),
          )
          .exactOptional(),
        ManifestKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The IAM role used to write to the specified S3 bucket\n' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configuration parameters for where in an S3 bucket to place the harvested content\n',
      }),
    startTime: z
      .string()
      .meta({ description: 'The start of the time-window which will be harvested\n' }),
  }),
  response: CreateHarvestJobResponseSchema,
})

export const getHarvestJobsIdHandler = defineHandler({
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
  response: DescribeHarvestJobResponseSchema,
})

export const getOriginEndpointsHandler = defineHandler({
  query: z.object({
    channelId: z.string().exactOptional(),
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
  response: ListOriginEndpointsResponseSchema,
})

export const postOriginEndpointsHandler = defineHandler({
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
                  'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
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
                  'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'CDN Authorization credentials' })
      .exactOptional(),
    channelId: z
      .string()
      .meta({
        description:
          'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
      }),
    cmafPackage: z
      .object({
        Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
        HlsManifests: z
          .intersection(
            ListOfHlsManifestCreateOrUpdateParametersSchema,
            z.any().meta({ description: 'A list of HLS manifest configurations' }),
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
        SegmentPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
              }),
          )
          .exactOptional(),
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'A Common Media Application Format (CMAF) packaging configuration.' })
      .exactOptional(),
    dashPackage: z
      .object({
        AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
        AdsOnDeliveryRestrictions: z
          .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
          .exactOptional(),
        Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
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
        ManifestWindowSeconds: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Time window (in seconds) contained in each manifest.' }),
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
        MinUpdatePeriodSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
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
                  'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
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
                  'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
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
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
        SuggestedPresentationDelaySeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description: 'Duration (in seconds) to delay live content before presentation.',
              }),
          )
          .exactOptional(),
        UtcTiming: z
          .intersection(
            UtcTimingSchema,
            z
              .any()
              .meta({
                description:
                  'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
              }),
          )
          .exactOptional(),
        UtcTimingUri: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A short text description of the OriginEndpoint.' })
      .exactOptional(),
    hlsPackage: z
      .object({
        AdMarkers: z
          .intersection(
            AdMarkersSchema,
            z
              .any()
              .meta({
                description:
                  'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
              }),
          )
          .exactOptional(),
        AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
        AdsOnDeliveryRestrictions: z
          .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
          .exactOptional(),
        Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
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
        PlaylistType: z
          .intersection(
            PlaylistTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
              }),
          )
          .exactOptional(),
        PlaylistWindowSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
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
    id: z
      .string()
      .meta({
        description:
          'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
      }),
    manifestName: z
      .string()
      .meta({
        description:
          'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
      })
      .exactOptional(),
    mssPackage: z
      .object({
        Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
        ManifestWindowSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({ description: 'The time window (in seconds) contained in each manifest.' }),
          )
          .exactOptional(),
        SegmentDurationSeconds: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
          )
          .exactOptional(),
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' })
      .exactOptional(),
    origination: z
      .enum(['ALLOW', 'DENY'])
      .meta({
        description:
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
      })
      .exactOptional(),
    startoverWindowSeconds: z
      .int()
      .meta({
        description:
          'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'A collection of tags associated with a resource' })
      .exactOptional(),
    timeDelaySeconds: z
      .int()
      .meta({
        description:
          'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
      })
      .exactOptional(),
    whitelist: z
      .array(StringSchema)
      .meta({
        description:
          'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
      })
      .exactOptional(),
  }),
  response: CreateOriginEndpointResponseSchema,
})

export const getOriginEndpointsIdHandler = defineHandler({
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
  response: DescribeOriginEndpointResponseSchema,
})

export const putOriginEndpointsIdHandler = defineHandler({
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
                  'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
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
                  'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'CDN Authorization credentials' })
      .exactOptional(),
    cmafPackage: z
      .object({
        Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
        HlsManifests: z
          .intersection(
            ListOfHlsManifestCreateOrUpdateParametersSchema,
            z.any().meta({ description: 'A list of HLS manifest configurations' }),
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
        SegmentPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
              }),
          )
          .exactOptional(),
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'A Common Media Application Format (CMAF) packaging configuration.' })
      .exactOptional(),
    dashPackage: z
      .object({
        AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
        AdsOnDeliveryRestrictions: z
          .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
          .exactOptional(),
        Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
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
        ManifestWindowSeconds: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'Time window (in seconds) contained in each manifest.' }),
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
        MinUpdatePeriodSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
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
                  'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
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
                  'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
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
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
        SuggestedPresentationDelaySeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description: 'Duration (in seconds) to delay live content before presentation.',
              }),
          )
          .exactOptional(),
        UtcTiming: z
          .intersection(
            UtcTimingSchema,
            z
              .any()
              .meta({
                description:
                  'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
              }),
          )
          .exactOptional(),
        UtcTimingUri: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A short text description of the OriginEndpoint.' })
      .exactOptional(),
    hlsPackage: z
      .object({
        AdMarkers: z
          .intersection(
            AdMarkersSchema,
            z
              .any()
              .meta({
                description:
                  'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
              }),
          )
          .exactOptional(),
        AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
        AdsOnDeliveryRestrictions: z
          .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
          .exactOptional(),
        Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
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
        PlaylistType: z
          .intersection(
            PlaylistTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
              }),
          )
          .exactOptional(),
        PlaylistWindowSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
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
    manifestName: z
      .string()
      .meta({ description: 'A short string that will be appended to the end of the Endpoint URL.' })
      .exactOptional(),
    mssPackage: z
      .object({
        Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
        ManifestWindowSeconds: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({ description: 'The time window (in seconds) contained in each manifest.' }),
          )
          .exactOptional(),
        SegmentDurationSeconds: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
          )
          .exactOptional(),
        StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
      })
      .meta({ description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' })
      .exactOptional(),
    origination: z
      .enum(['ALLOW', 'DENY'])
      .meta({
        description:
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
      })
      .exactOptional(),
    startoverWindowSeconds: z
      .int()
      .meta({
        description:
          'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
      })
      .exactOptional(),
    timeDelaySeconds: z
      .int()
      .meta({
        description:
          'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
      })
      .exactOptional(),
    whitelist: z
      .array(StringSchema)
      .meta({
        description:
          'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
      })
      .exactOptional(),
  }),
  response: UpdateOriginEndpointResponseSchema,
})

export const deleteOriginEndpointsIdHandler = defineHandler({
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
  response: DeleteOriginEndpointResponseSchema,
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
  json: z.object({ tags: z.record(z.string(), StringSchema).meta({ description: '' }) }),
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
