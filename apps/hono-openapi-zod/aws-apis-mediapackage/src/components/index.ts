import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const EgressAccessLogsSchema = z
  .object({
    LogGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'Customize the log group name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Configure egress access logging.' })
  .meta({ ref: 'EgressAccessLogs' })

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
  .meta({ ref: 'IngestEndpoint' })

export type IngestEndpoint = z.infer<typeof IngestEndpointSchema>

export const ListOfIngestEndpointSchema = z
  .array(IngestEndpointSchema)
  .meta({ ref: '__listOfIngestEndpoint' })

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
  .meta({ ref: 'HlsIngest' })

export type HlsIngest = z.infer<typeof HlsIngestSchema>

export const IngressAccessLogsSchema = z
  .object({
    LogGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'Customize the log group name.' }))
      .exactOptional(),
  })
  .meta({ description: 'Configure ingress access logging.' })
  .meta({ ref: 'IngressAccessLogs' })

export type IngressAccessLogs = z.infer<typeof IngressAccessLogsSchema>

export const TagsSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: 'A collection of tags associated with a resource' })
  .meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const ConfigureLogsResponseSchema = z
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
  .meta({ ref: 'ConfigureLogsResponse' })

export type ConfigureLogsResponse = z.infer<typeof ConfigureLogsResponseSchema>

export const UnprocessableEntityExceptionSchema = z
  .any()
  .meta({ ref: 'UnprocessableEntityException' })

export type UnprocessableEntityException = z.infer<typeof UnprocessableEntityExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = z.any().meta({ ref: 'ForbiddenException' })

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const CreateChannelResponseSchema = z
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
  .meta({ ref: 'CreateChannelResponse' })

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
  .meta({ ref: 'S3Destination' })

export type S3Destination = z.infer<typeof S3DestinationSchema>

export const StatusSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED']).meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const CreateHarvestJobResponseSchema = z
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
  .meta({ ref: 'CreateHarvestJobResponse' })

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
  .meta({ ref: 'Authorization' })

export type Authorization = z.infer<typeof AuthorizationSchema>

export const CmafEncryptionMethodSchema = z
  .enum(['SAMPLE_AES', 'AES_CTR'])
  .meta({ description: 'The encryption method to use.' })
  .meta({ ref: 'CmafEncryptionMethod' })

export type CmafEncryptionMethod = z.infer<typeof CmafEncryptionMethodSchema>

export const IntegerSchema = z.int().meta({ ref: '__integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const PresetSpeke20AudioSchema = z
  .enum(['PRESET-AUDIO-1', 'PRESET-AUDIO-2', 'PRESET-AUDIO-3', 'SHARED', 'UNENCRYPTED'])
  .meta({ ref: 'PresetSpeke20Audio' })

export type PresetSpeke20Audio = z.infer<typeof PresetSpeke20AudioSchema>

export const PresetSpeke20VideoSchema = z
  .enum([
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
  .meta({ ref: 'PresetSpeke20Video' })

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
  .meta({ ref: 'EncryptionContractConfiguration' })

export type EncryptionContractConfiguration = z.infer<typeof EncryptionContractConfigurationSchema>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: '__listOf__string' })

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
  .meta({ ref: 'SpekeKeyProvider' })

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
  .meta({ ref: 'CmafEncryption' })

export type CmafEncryption = z.infer<typeof CmafEncryptionSchema>

export const AdMarkersSchema = z
  .enum(['NONE', 'SCTE35_ENHANCED', 'PASSTHROUGH', 'DATERANGE'])
  .meta({ ref: 'AdMarkers' })

export type AdMarkers = z.infer<typeof AdMarkersSchema>

export const BooleanSchema = z.boolean().meta({ ref: '__boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const PlaylistTypeSchema = z.enum(['NONE', 'EVENT', 'VOD']).meta({ ref: 'PlaylistType' })

export type PlaylistType = z.infer<typeof PlaylistTypeSchema>

export const AdTriggersElementSchema = z
  .enum([
    'SPLICE_INSERT',
    'BREAK',
    'PROVIDER_ADVERTISEMENT',
    'DISTRIBUTOR_ADVERTISEMENT',
    'PROVIDER_PLACEMENT_OPPORTUNITY',
    'DISTRIBUTOR_PLACEMENT_OPPORTUNITY',
    'PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY',
    'DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY',
  ])
  .meta({ ref: '__AdTriggersElement' })

export type AdTriggersElement = z.infer<typeof AdTriggersElementSchema>

export const AdTriggersSchema = z
  .array(AdTriggersElementSchema)
  .meta({
    description:
      'A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no\nad markers are output.  Specify multiple items to create ad markers for all of the included\nmessage types.\n',
  })
  .meta({ ref: 'AdTriggers' })

export type AdTriggers = z.infer<typeof AdTriggersSchema>

export const AdsOnDeliveryRestrictionsSchema = z
  .enum(['NONE', 'RESTRICTED', 'UNRESTRICTED', 'BOTH'])
  .meta({
    description:
      'This setting allows the delivery restriction flags on SCTE-35 segmentation descriptors to\ndetermine whether a message signals an ad.  Choosing "NONE" means no SCTE-35 messages become\nads.  Choosing "RESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that\ncontain delivery restrictions will be treated as ads.  Choosing "UNRESTRICTED" means SCTE-35\nmessages of the types specified in AdTriggers that do not contain delivery restrictions will\nbe treated as ads.  Choosing "BOTH" means all SCTE-35 messages of the types specified in\nAdTriggers will be treated as ads.  Note that Splice Insert messages do not have these flags\nand are always treated as ads if specified in AdTriggers.\n',
  })
  .meta({ ref: 'AdsOnDeliveryRestrictions' })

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
  .meta({ ref: 'HlsManifest' })

export type HlsManifest = z.infer<typeof HlsManifestSchema>

export const ListOfHlsManifestSchema = z
  .array(HlsManifestSchema)
  .meta({ ref: '__listOfHlsManifest' })

export type ListOfHlsManifest = z.infer<typeof ListOfHlsManifestSchema>

export const StreamOrderSchema = z
  .enum(['ORIGINAL', 'VIDEO_BITRATE_ASCENDING', 'VIDEO_BITRATE_DESCENDING'])
  .meta({ ref: 'StreamOrder' })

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
  .meta({ ref: 'StreamSelection' })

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
  .meta({ ref: 'CmafPackage' })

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
  .meta({ ref: 'DashEncryption' })

export type DashEncryption = z.infer<typeof DashEncryptionSchema>

export const ManifestLayoutSchema = z.enum(['FULL', 'COMPACT']).meta({ ref: 'ManifestLayout' })

export type ManifestLayout = z.infer<typeof ManifestLayoutSchema>

export const PeriodTriggersElementSchema = z.literal('ADS').meta({ ref: '__PeriodTriggersElement' })

export type PeriodTriggersElement = z.infer<typeof PeriodTriggersElementSchema>

export const ListOfPeriodTriggersElementSchema = z
  .array(PeriodTriggersElementSchema)
  .meta({ ref: '__listOf__PeriodTriggersElement' })

export type ListOfPeriodTriggersElement = z.infer<typeof ListOfPeriodTriggersElementSchema>

export const ProfileSchema = z
  .enum(['NONE', 'HBBTV_1_5', 'HYBRIDCAST', 'DVB_DASH_2014'])
  .meta({ ref: 'Profile' })

export type Profile = z.infer<typeof ProfileSchema>

export const SegmentTemplateFormatSchema = z
  .enum(['NUMBER_WITH_TIMELINE', 'TIME_WITH_TIMELINE', 'NUMBER_WITH_DURATION'])
  .meta({ ref: 'SegmentTemplateFormat' })

export type SegmentTemplateFormat = z.infer<typeof SegmentTemplateFormatSchema>

export const UtcTimingSchema = z
  .enum(['NONE', 'HTTP-HEAD', 'HTTP-ISO', 'HTTP-XSDATE'])
  .meta({ ref: 'UtcTiming' })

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
  .meta({ ref: 'DashPackage' })

export type DashPackage = z.infer<typeof DashPackageSchema>

export const EncryptionMethodSchema = z
  .enum(['AES_128', 'SAMPLE_AES'])
  .meta({ ref: 'EncryptionMethod' })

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
  .meta({ ref: 'HlsEncryption' })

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
  .meta({ ref: 'HlsPackage' })

export type HlsPackage = z.infer<typeof HlsPackageSchema>

export const MssEncryptionSchema = z
  .object({ SpekeKeyProvider: z.intersection(SpekeKeyProviderSchema, z.any()) })
  .meta({ description: 'A Microsoft Smooth Streaming (MSS) encryption configuration.' })
  .meta({ ref: 'MssEncryption' })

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
  .meta({ ref: 'MssPackage' })

export type MssPackage = z.infer<typeof MssPackageSchema>

export const OriginationSchema = z.enum(['ALLOW', 'DENY']).meta({ ref: 'Origination' })

export type Origination = z.infer<typeof OriginationSchema>

export const CreateOriginEndpointResponseSchema = z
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
  .meta({ ref: 'CreateOriginEndpointResponse' })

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
  .meta({ ref: 'HlsManifestCreateOrUpdateParameters' })

export type HlsManifestCreateOrUpdateParameters = z.infer<
  typeof HlsManifestCreateOrUpdateParametersSchema
>

export const ListOfHlsManifestCreateOrUpdateParametersSchema = z
  .array(HlsManifestCreateOrUpdateParametersSchema)
  .meta({ ref: '__listOfHlsManifestCreateOrUpdateParameters' })

export type ListOfHlsManifestCreateOrUpdateParameters = z.infer<
  typeof ListOfHlsManifestCreateOrUpdateParametersSchema
>

export const DeleteChannelResponseSchema = z.object({}).meta({ ref: 'DeleteChannelResponse' })

export type DeleteChannelResponse = z.infer<typeof DeleteChannelResponseSchema>

export const DeleteOriginEndpointResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteOriginEndpointResponse' })

export type DeleteOriginEndpointResponse = z.infer<typeof DeleteOriginEndpointResponseSchema>

export const DescribeChannelResponseSchema = z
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
  .meta({ ref: 'DescribeChannelResponse' })

export type DescribeChannelResponse = z.infer<typeof DescribeChannelResponseSchema>

export const DescribeHarvestJobResponseSchema = z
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
  .meta({ ref: 'DescribeHarvestJobResponse' })

export type DescribeHarvestJobResponse = z.infer<typeof DescribeHarvestJobResponseSchema>

export const DescribeOriginEndpointResponseSchema = z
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
  .meta({ ref: 'DescribeOriginEndpointResponse' })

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
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const ListOfChannelSchema = z.array(ChannelSchema).meta({ ref: '__listOfChannel' })

export type ListOfChannel = z.infer<typeof ListOfChannelSchema>

export const ListChannelsResponseSchema = z
  .object({
    Channels: z
      .intersection(
        ListOfChannelSchema,
        z.any().meta({ description: 'A list of Channel records.' }),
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
  .meta({ ref: 'ListChannelsResponse' })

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
  .meta({ ref: 'HarvestJob' })

export type HarvestJob = z.infer<typeof HarvestJobSchema>

export const ListOfHarvestJobSchema = z.array(HarvestJobSchema).meta({ ref: '__listOfHarvestJob' })

export type ListOfHarvestJob = z.infer<typeof ListOfHarvestJobSchema>

export const ListHarvestJobsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListHarvestJobsResponse' })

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
  .meta({ ref: 'OriginEndpoint' })

export type OriginEndpoint = z.infer<typeof OriginEndpointSchema>

export const ListOfOriginEndpointSchema = z
  .array(OriginEndpointSchema)
  .meta({ ref: '__listOfOriginEndpoint' })

export type ListOfOriginEndpoint = z.infer<typeof ListOfOriginEndpointSchema>

export const ListOriginEndpointsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListOriginEndpointsResponse' })

export type ListOriginEndpointsResponse = z.infer<typeof ListOriginEndpointsResponseSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema).meta({ ref: '__mapOf__string' })

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = z
  .object({ Tags: z.intersection(MapOfStringSchema, z.any()).exactOptional() })
  .meta({ ref: 'ListTagsForResourceResponse' })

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
  .meta({ ref: 'RotateChannelCredentialsResponse' })

export type RotateChannelCredentialsResponse = z.infer<
  typeof RotateChannelCredentialsResponseSchema
>

export const RotateIngestEndpointCredentialsResponseSchema = z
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
  .meta({ ref: 'RotateIngestEndpointCredentialsResponse' })

export type RotateIngestEndpointCredentialsResponse = z.infer<
  typeof RotateIngestEndpointCredentialsResponseSchema
>

export const UpdateChannelResponseSchema = z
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
  .meta({ ref: 'UpdateChannelResponse' })

export type UpdateChannelResponse = z.infer<typeof UpdateChannelResponseSchema>

export const UpdateOriginEndpointResponseSchema = z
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
  .meta({ ref: 'UpdateOriginEndpointResponse' })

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
  .meta({ ref: 'CmafPackageCreateOrUpdateParameters' })

export type CmafPackageCreateOrUpdateParameters = z.infer<
  typeof CmafPackageCreateOrUpdateParametersSchema
>

export const ConfigureLogsRequestSchema = z
  .object({
    EgressAccessLogs: z.intersection(EgressAccessLogsSchema, z.any()).exactOptional(),
    IngressAccessLogs: z.intersection(IngressAccessLogsSchema, z.any()).exactOptional(),
  })
  .meta({ description: 'the option to configure log subscription.' })
  .meta({ ref: 'ConfigureLogsRequest' })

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
  .meta({ ref: 'CreateChannelRequest' })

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
  .meta({ ref: 'CreateHarvestJobRequest' })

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
  .meta({ ref: 'CreateOriginEndpointRequest' })

export type CreateOriginEndpointRequest = z.infer<typeof CreateOriginEndpointRequestSchema>

export const DeleteChannelRequestSchema = z.object({}).meta({ ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const DeleteOriginEndpointRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteOriginEndpointRequest' })

export type DeleteOriginEndpointRequest = z.infer<typeof DeleteOriginEndpointRequestSchema>

export const DescribeChannelRequestSchema = z.object({}).meta({ ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = z.infer<typeof DescribeChannelRequestSchema>

export const DescribeHarvestJobRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeHarvestJobRequest' })

export type DescribeHarvestJobRequest = z.infer<typeof DescribeHarvestJobRequestSchema>

export const DescribeOriginEndpointRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeOriginEndpointRequest' })

export type DescribeOriginEndpointRequest = z.infer<typeof DescribeOriginEndpointRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(1000).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListChannelsRequestSchema = z.object({}).meta({ ref: 'ListChannelsRequest' })

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const ListHarvestJobsRequestSchema = z.object({}).meta({ ref: 'ListHarvestJobsRequest' })

export type ListHarvestJobsRequest = z.infer<typeof ListHarvestJobsRequestSchema>

export const ListOriginEndpointsRequestSchema = z
  .object({})
  .meta({ ref: 'ListOriginEndpointsRequest' })

export type ListOriginEndpointsRequest = z.infer<typeof ListOriginEndpointsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RotateChannelCredentialsRequestSchema = z
  .object({})
  .meta({ deprecated: true })
  .meta({ ref: 'RotateChannelCredentialsRequest' })

export type RotateChannelCredentialsRequest = z.infer<typeof RotateChannelCredentialsRequestSchema>

export const RotateIngestEndpointCredentialsRequestSchema = z
  .object({})
  .meta({ ref: 'RotateIngestEndpointCredentialsRequest' })

export type RotateIngestEndpointCredentialsRequest = z.infer<
  typeof RotateIngestEndpointCredentialsRequestSchema
>

export const TagResourceRequestSchema = z
  .object({ Tags: z.intersection(MapOfStringSchema, z.any()) })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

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
  .meta({ ref: 'UpdateChannelRequest' })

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
  .meta({ ref: 'UpdateOriginEndpointRequest' })

export type UpdateOriginEndpointRequest = z.infer<typeof UpdateOriginEndpointRequestSchema>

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
