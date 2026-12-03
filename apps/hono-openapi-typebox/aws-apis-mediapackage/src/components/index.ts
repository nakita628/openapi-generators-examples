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

export const EgressAccessLogsSchema = Type.Object(
  {
    LogGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Customize the log group name.' })]),
    ),
  },
  { ref: 'EgressAccessLogs', description: 'Configure egress access logging.' },
)

export type EgressAccessLogs = Static<typeof EgressAccessLogsSchema>

export const IngestEndpointSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The system generated unique identifier for the IngestEndpoint' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The system generated password for ingest authentication.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ingest URL to which the source stream should be sent.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The system generated username for ingest authentication.' }),
      ]),
    ),
  },
  { ref: 'IngestEndpoint', description: 'An endpoint for ingesting source content for a Channel.' },
)

export type IngestEndpoint = Static<typeof IngestEndpointSchema>

export const ListOfIngestEndpointSchema = Type.Array(IngestEndpointSchema, {
  ref: '__listOfIngestEndpoint',
})

export type ListOfIngestEndpoint = Static<typeof ListOfIngestEndpointSchema>

export const HlsIngestSchema = Type.Object(
  {
    IngestEndpoints: Type.Optional(
      Type.Intersect([
        ListOfIngestEndpointSchema,
        Type.Any({ description: 'A list of endpoints to which the source stream should be sent.' }),
      ]),
    ),
  },
  { ref: 'HlsIngest', description: 'An HTTP Live Streaming (HLS) ingest resource configuration.' },
)

export type HlsIngest = Static<typeof HlsIngestSchema>

export const IngressAccessLogsSchema = Type.Object(
  {
    LogGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Customize the log group name.' })]),
    ),
  },
  { ref: 'IngressAccessLogs', description: 'Configure ingress access logging.' },
)

export type IngressAccessLogs = Static<typeof IngressAccessLogsSchema>

export const TagsSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'Tags',
  description: 'A collection of tags associated with a resource',
})

export type Tags = Static<typeof TagsSchema>

export const ConfigureLogsResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the Channel was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    HlsIngest: Type.Optional(Type.Intersect([HlsIngestSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Channel.' })]),
    ),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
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

export const CreateChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the Channel was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    HlsIngest: Type.Optional(Type.Intersect([HlsIngestSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Channel.' })]),
    ),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'CreateChannelResponse' },
)

export type CreateChannelResponse = Static<typeof CreateChannelResponseSchema>

export const S3DestinationSchema = Type.Object(
  {
    BucketName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of an S3 bucket within which harvested content will be exported\n',
      }),
    ]),
    ManifestKey: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
      }),
    ]),
    RoleArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IAM role used to write to the specified S3 bucket\n' }),
    ]),
  },
  {
    ref: 'S3Destination',
    description:
      'Configuration parameters for where in an S3 bucket to place the harvested content\n',
  },
)

export type S3Destination = Static<typeof S3DestinationSchema>

export const StatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const CreateHarvestJobResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the HarvestJob.\n' }),
      ]),
    ),
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Channel that the HarvestJob will harvest from.\n' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the HarvestJob was submitted.\n' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The end of the time-window which will be harvested.\n' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
        }),
      ]),
    ),
    OriginEndpointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        }),
      ]),
    ),
    S3Destination: Type.Optional(Type.Intersect([S3DestinationSchema, Type.Any()])),
    StartTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The start of the time-window which will be harvested.\n' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
        }),
      ]),
    ),
  },
  { ref: 'CreateHarvestJobResponse' },
)

export type CreateHarvestJobResponse = Static<typeof CreateHarvestJobResponseSchema>

export const AuthorizationSchema = Type.Object(
  {
    CdnIdentifierSecret: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
      }),
    ]),
    SecretsRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
      }),
    ]),
  },
  { ref: 'Authorization', description: 'CDN Authorization credentials' },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const CmafEncryptionMethodSchema = Type.Union(
  [Type.Literal('SAMPLE_AES'), Type.Literal('AES_CTR')],
  { ref: 'CmafEncryptionMethod', description: 'The encryption method to use.' },
)

export type CmafEncryptionMethod = Static<typeof CmafEncryptionMethodSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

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
      'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH or CMAF endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  },
)

export type EncryptionContractConfiguration = Static<typeof EncryptionContractConfigurationSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const SpekeKeyProviderSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An Amazon Resource Name (ARN) of a Certificate Manager certificate\nthat MediaPackage will use for enforcing secure end-to-end data\ntransfer with the key provider service.\n',
        }),
      ]),
    ),
    EncryptionContractConfiguration: Type.Optional(
      Type.Intersect([EncryptionContractConfigurationSchema, Type.Any()]),
    ),
    ResourceId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The resource ID to include in key requests.' }),
    ]),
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
    EncryptionMethod: Type.Optional(Type.Intersect([CmafEncryptionMethodSchema, Type.Any()])),
    KeyRotationIntervalSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Time (in seconds) between each encryption key rotation.' }),
      ]),
    ),
    SpekeKeyProvider: Type.Intersect([SpekeKeyProviderSchema, Type.Any()]),
  },
  {
    ref: 'CmafEncryption',
    description: 'A Common Media Application Format (CMAF) encryption configuration.',
  },
)

export type CmafEncryption = Static<typeof CmafEncryptionSchema>

export const AdMarkersSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('SCTE35_ENHANCED'),
    Type.Literal('PASSTHROUGH'),
    Type.Literal('DATERANGE'),
  ],
  { ref: 'AdMarkers' },
)

export type AdMarkers = Static<typeof AdMarkersSchema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const PlaylistTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('EVENT'), Type.Literal('VOD')],
  { ref: 'PlaylistType' },
)

export type PlaylistType = Static<typeof PlaylistTypeSchema>

export const AdTriggersElementSchema = Type.Union(
  [
    Type.Literal('SPLICE_INSERT'),
    Type.Literal('BREAK'),
    Type.Literal('PROVIDER_ADVERTISEMENT'),
    Type.Literal('DISTRIBUTOR_ADVERTISEMENT'),
    Type.Literal('PROVIDER_PLACEMENT_OPPORTUNITY'),
    Type.Literal('DISTRIBUTOR_PLACEMENT_OPPORTUNITY'),
    Type.Literal('PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY'),
    Type.Literal('DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY'),
  ],
  { ref: '__AdTriggersElement' },
)

export type AdTriggersElement = Static<typeof AdTriggersElementSchema>

export const AdTriggersSchema = Type.Array(AdTriggersElementSchema, {
  ref: 'AdTriggers',
  description:
    'A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no\nad markers are output.  Specify multiple items to create ad markers for all of the included\nmessage types.\n',
})

export type AdTriggers = Static<typeof AdTriggersSchema>

export const AdsOnDeliveryRestrictionsSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('RESTRICTED'),
    Type.Literal('UNRESTRICTED'),
    Type.Literal('BOTH'),
  ],
  {
    ref: 'AdsOnDeliveryRestrictions',
    description:
      'This setting allows the delivery restriction flags on SCTE-35 segmentation descriptors to\ndetermine whether a message signals an ad.  Choosing "NONE" means no SCTE-35 messages become\nads.  Choosing "RESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that\ncontain delivery restrictions will be treated as ads.  Choosing "UNRESTRICTED" means SCTE-35\nmessages of the types specified in AdTriggers that do not contain delivery restrictions will\nbe treated as ads.  Choosing "BOTH" means all SCTE-35 messages of the types specified in\nAdTriggers will be treated as ads.  Note that Splice Insert messages do not have these flags\nand are always treated as ads if specified in AdTriggers.\n',
  },
)

export type AdsOnDeliveryRestrictions = Static<typeof AdsOnDeliveryRestrictionsSchema>

export const HlsManifestSchema = Type.Object(
  {
    AdMarkers: Type.Optional(
      Type.Intersect([
        AdMarkersSchema,
        Type.Any({
          description:
            'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
        }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
      }),
    ]),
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
        Type.Any({
          description:
            'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
        }),
      ]),
    ),
    PlaylistType: Type.Optional(
      Type.Intersect([
        PlaylistTypeSchema,
        Type.Any({
          description:
            'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
        }),
      ]),
    ),
    PlaylistWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
      ]),
    ),
    AdTriggers: Type.Optional(Type.Intersect([AdTriggersSchema, Type.Any()])),
    AdsOnDeliveryRestrictions: Type.Optional(
      Type.Intersect([AdsOnDeliveryRestrictionsSchema, Type.Any()]),
    ),
  },
  { ref: 'HlsManifest', description: 'A HTTP Live Streaming (HLS) manifest configuration.' },
)

export type HlsManifest = Static<typeof HlsManifestSchema>

export const ListOfHlsManifestSchema = Type.Array(HlsManifestSchema, { ref: '__listOfHlsManifest' })

export type ListOfHlsManifest = Static<typeof ListOfHlsManifestSchema>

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

export const CmafPackageSchema = Type.Object(
  {
    Encryption: Type.Optional(Type.Intersect([CmafEncryptionSchema, Type.Any()])),
    HlsManifests: Type.Optional(
      Type.Intersect([
        ListOfHlsManifestSchema,
        Type.Any({ description: 'A list of HLS manifest configurations' }),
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
    SegmentPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
        }),
      ]),
    ),
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
  },
  {
    ref: 'CmafPackage',
    description: 'A Common Media Application Format (CMAF) packaging configuration.',
  },
)

export type CmafPackage = Static<typeof CmafPackageSchema>

export const DashEncryptionSchema = Type.Object(
  {
    KeyRotationIntervalSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Time (in seconds) between each encryption key rotation.' }),
      ]),
    ),
    SpekeKeyProvider: Type.Intersect([SpekeKeyProviderSchema, Type.Any()]),
  },
  {
    ref: 'DashEncryption',
    description: 'A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.',
  },
)

export type DashEncryption = Static<typeof DashEncryptionSchema>

export const ManifestLayoutSchema = Type.Union([Type.Literal('FULL'), Type.Literal('COMPACT')], {
  ref: 'ManifestLayout',
})

export type ManifestLayout = Static<typeof ManifestLayoutSchema>

export const PeriodTriggersElementSchema = Type.Literal('ADS', { ref: '__PeriodTriggersElement' })

export type PeriodTriggersElement = Static<typeof PeriodTriggersElementSchema>

export const ListOfPeriodTriggersElementSchema = Type.Array(PeriodTriggersElementSchema, {
  ref: '__listOf__PeriodTriggersElement',
})

export type ListOfPeriodTriggersElement = Static<typeof ListOfPeriodTriggersElementSchema>

export const ProfileSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('HBBTV_1_5'),
    Type.Literal('HYBRIDCAST'),
    Type.Literal('DVB_DASH_2014'),
  ],
  { ref: 'Profile' },
)

export type Profile = Static<typeof ProfileSchema>

export const SegmentTemplateFormatSchema = Type.Union(
  [
    Type.Literal('NUMBER_WITH_TIMELINE'),
    Type.Literal('TIME_WITH_TIMELINE'),
    Type.Literal('NUMBER_WITH_DURATION'),
  ],
  { ref: 'SegmentTemplateFormat' },
)

export type SegmentTemplateFormat = Static<typeof SegmentTemplateFormatSchema>

export const UtcTimingSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('HTTP-HEAD'),
    Type.Literal('HTTP-ISO'),
    Type.Literal('HTTP-XSDATE'),
  ],
  { ref: 'UtcTiming' },
)

export type UtcTiming = Static<typeof UtcTimingSchema>

export const DashPackageSchema = Type.Object(
  {
    AdTriggers: Type.Optional(Type.Intersect([AdTriggersSchema, Type.Any()])),
    AdsOnDeliveryRestrictions: Type.Optional(
      Type.Intersect([AdsOnDeliveryRestrictionsSchema, Type.Any()]),
    ),
    Encryption: Type.Optional(Type.Intersect([DashEncryptionSchema, Type.Any()])),
    IncludeIframeOnlyStream: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'When enabled, an I-Frame only stream will be included in the output.',
        }),
      ]),
    ),
    ManifestLayout: Type.Optional(
      Type.Intersect([
        ManifestLayoutSchema,
        Type.Any({
          description:
            'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
        }),
      ]),
    ),
    ManifestWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Time window (in seconds) contained in each manifest.' }),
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
    MinUpdatePeriodSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
        }),
      ]),
    ),
    PeriodTriggers: Type.Optional(
      Type.Intersect([
        ListOfPeriodTriggersElementSchema,
        Type.Any({
          description:
            'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
        }),
      ]),
    ),
    Profile: Type.Optional(
      Type.Intersect([
        ProfileSchema,
        Type.Any({
          description:
            'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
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
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
    SuggestedPresentationDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Duration (in seconds) to delay live content before presentation.',
        }),
      ]),
    ),
    UtcTiming: Type.Optional(
      Type.Intersect([
        UtcTimingSchema,
        Type.Any({
          description:
            'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
        }),
      ]),
    ),
    UtcTimingUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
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
    KeyRotationIntervalSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Interval (in seconds) between each encryption key rotation.' }),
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
    SpekeKeyProvider: Type.Intersect([SpekeKeyProviderSchema, Type.Any()]),
  },
  { ref: 'HlsEncryption', description: 'An HTTP Live Streaming (HLS) encryption configuration.' },
)

export type HlsEncryption = Static<typeof HlsEncryptionSchema>

export const HlsPackageSchema = Type.Object(
  {
    AdMarkers: Type.Optional(
      Type.Intersect([
        AdMarkersSchema,
        Type.Any({
          description:
            'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
        }),
      ]),
    ),
    AdTriggers: Type.Optional(Type.Intersect([AdTriggersSchema, Type.Any()])),
    AdsOnDeliveryRestrictions: Type.Optional(
      Type.Intersect([AdsOnDeliveryRestrictionsSchema, Type.Any()]),
    ),
    Encryption: Type.Optional(Type.Intersect([HlsEncryptionSchema, Type.Any()])),
    IncludeDvbSubtitles: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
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
    PlaylistType: Type.Optional(
      Type.Intersect([
        PlaylistTypeSchema,
        Type.Any({
          description:
            'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
        }),
      ]),
    ),
    PlaylistWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
    SegmentDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
        }),
      ]),
    ),
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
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

export const MssPackageSchema = Type.Object(
  {
    Encryption: Type.Optional(Type.Intersect([MssEncryptionSchema, Type.Any()])),
    ManifestWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The time window (in seconds) contained in each manifest.' }),
      ]),
    ),
    SegmentDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The duration (in seconds) of each segment.' }),
      ]),
    ),
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
  },
  { ref: 'MssPackage', description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' },
)

export type MssPackage = Static<typeof MssPackageSchema>

export const OriginationSchema = Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
  ref: 'Origination',
})

export type Origination = Static<typeof OriginationSchema>

export const CreateOriginEndpointResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
      ]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
      ]),
    ),
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the OriginEndpoint was created.' }),
      ]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the OriginEndpoint.' }),
      ]),
    ),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the OriginEndpoint.' })]),
    ),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
      ]),
    ),
    StartoverWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
    TimeDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
      ]),
    ),
    Whitelist: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
      ]),
    ),
  },
  { ref: 'CreateOriginEndpointResponse' },
)

export type CreateOriginEndpointResponse = Static<typeof CreateOriginEndpointResponseSchema>

export const HlsManifestCreateOrUpdateParametersSchema = Type.Object(
  {
    AdMarkers: Type.Optional(
      Type.Intersect([
        AdMarkersSchema,
        Type.Any({
          description:
            'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
        }),
      ]),
    ),
    AdTriggers: Type.Optional(Type.Intersect([AdTriggersSchema, Type.Any()])),
    AdsOnDeliveryRestrictions: Type.Optional(
      Type.Intersect([AdsOnDeliveryRestrictionsSchema, Type.Any()]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
      }),
    ]),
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
        Type.Any({
          description:
            'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
        }),
      ]),
    ),
    PlaylistType: Type.Optional(
      Type.Intersect([
        PlaylistTypeSchema,
        Type.Any({
          description:
            'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
        }),
      ]),
    ),
    PlaylistWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Time window (in seconds) contained in each parent manifest.' }),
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
  },
  {
    ref: 'HlsManifestCreateOrUpdateParameters',
    description: 'A HTTP Live Streaming (HLS) manifest configuration.',
  },
)

export type HlsManifestCreateOrUpdateParameters = Static<
  typeof HlsManifestCreateOrUpdateParametersSchema
>

export const ListOfHlsManifestCreateOrUpdateParametersSchema = Type.Array(
  HlsManifestCreateOrUpdateParametersSchema,
  { ref: '__listOfHlsManifestCreateOrUpdateParameters' },
)

export type ListOfHlsManifestCreateOrUpdateParameters = Static<
  typeof ListOfHlsManifestCreateOrUpdateParametersSchema
>

export const DeleteChannelResponseSchema = Type.Object({}, { ref: 'DeleteChannelResponse' })

export type DeleteChannelResponse = Static<typeof DeleteChannelResponseSchema>

export const DeleteOriginEndpointResponseSchema = Type.Object(
  {},
  { ref: 'DeleteOriginEndpointResponse' },
)

export type DeleteOriginEndpointResponse = Static<typeof DeleteOriginEndpointResponseSchema>

export const DescribeChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the Channel was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    HlsIngest: Type.Optional(Type.Intersect([HlsIngestSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Channel.' })]),
    ),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'DescribeChannelResponse' },
)

export type DescribeChannelResponse = Static<typeof DescribeChannelResponseSchema>

export const DescribeHarvestJobResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the HarvestJob.\n' }),
      ]),
    ),
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Channel that the HarvestJob will harvest from.\n' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the HarvestJob was submitted.\n' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The end of the time-window which will be harvested.\n' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
        }),
      ]),
    ),
    OriginEndpointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        }),
      ]),
    ),
    S3Destination: Type.Optional(Type.Intersect([S3DestinationSchema, Type.Any()])),
    StartTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The start of the time-window which will be harvested.\n' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
        }),
      ]),
    ),
  },
  { ref: 'DescribeHarvestJobResponse' },
)

export type DescribeHarvestJobResponse = Static<typeof DescribeHarvestJobResponseSchema>

export const DescribeOriginEndpointResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
      ]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
      ]),
    ),
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the OriginEndpoint was created.' }),
      ]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the OriginEndpoint.' }),
      ]),
    ),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the OriginEndpoint.' })]),
    ),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
      ]),
    ),
    StartoverWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
    TimeDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
      ]),
    ),
    Whitelist: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOriginEndpointResponse' },
)

export type DescribeOriginEndpointResponse = Static<typeof DescribeOriginEndpointResponseSchema>

export const ChannelSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the Channel was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    HlsIngest: Type.Optional(Type.Intersect([HlsIngestSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Channel.' })]),
    ),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'Channel', description: 'A Channel resource configuration.' },
)

export type Channel = Static<typeof ChannelSchema>

export const ListOfChannelSchema = Type.Array(ChannelSchema, { ref: '__listOfChannel' })

export type ListOfChannel = Static<typeof ListOfChannelSchema>

export const ListChannelsResponseSchema = Type.Object(
  {
    Channels: Type.Optional(
      Type.Intersect([
        ListOfChannelSchema,
        Type.Any({ description: 'A list of Channel records.' }),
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
  { ref: 'ListChannelsResponse' },
)

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const HarvestJobSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the HarvestJob.\n' }),
      ]),
    ),
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Channel that the HarvestJob will harvest from.\n' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the HarvestJob was submitted.\n' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The end of the time-window which will be harvested.\n' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
        }),
      ]),
    ),
    OriginEndpointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        }),
      ]),
    ),
    S3Destination: Type.Optional(Type.Intersect([S3DestinationSchema, Type.Any()])),
    StartTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The start of the time-window which will be harvested.\n' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
        }),
      ]),
    ),
  },
  { ref: 'HarvestJob', description: 'A HarvestJob resource configuration' },
)

export type HarvestJob = Static<typeof HarvestJobSchema>

export const ListOfHarvestJobSchema = Type.Array(HarvestJobSchema, { ref: '__listOfHarvestJob' })

export type ListOfHarvestJob = Static<typeof ListOfHarvestJobSchema>

export const ListHarvestJobsResponseSchema = Type.Object(
  {
    HarvestJobs: Type.Optional(
      Type.Intersect([
        ListOfHarvestJobSchema,
        Type.Any({ description: 'A list of HarvestJob records.' }),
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
  { ref: 'ListHarvestJobsResponse' },
)

export type ListHarvestJobsResponse = Static<typeof ListHarvestJobsResponseSchema>

export const OriginEndpointSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
      ]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
      ]),
    ),
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the OriginEndpoint was created.' }),
      ]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the OriginEndpoint.' }),
      ]),
    ),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the OriginEndpoint.' })]),
    ),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
      ]),
    ),
    StartoverWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
    TimeDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
      ]),
    ),
    Whitelist: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
      ]),
    ),
  },
  { ref: 'OriginEndpoint', description: 'An OriginEndpoint resource configuration.' },
)

export type OriginEndpoint = Static<typeof OriginEndpointSchema>

export const ListOfOriginEndpointSchema = Type.Array(OriginEndpointSchema, {
  ref: '__listOfOriginEndpoint',
})

export type ListOfOriginEndpoint = Static<typeof ListOfOriginEndpointSchema>

export const ListOriginEndpointsResponseSchema = Type.Object(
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
    OriginEndpoints: Type.Optional(
      Type.Intersect([
        ListOfOriginEndpointSchema,
        Type.Any({ description: 'A list of OriginEndpoint records.' }),
      ]),
    ),
  },
  { ref: 'ListOriginEndpointsResponse' },
)

export type ListOriginEndpointsResponse = Static<typeof ListOriginEndpointsResponseSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: '__mapOf__string',
})

export type MapOfString = Static<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  { Tags: Type.Optional(Type.Intersect([MapOfStringSchema, Type.Any()])) },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const RotateChannelCredentialsResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the Channel was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    HlsIngest: Type.Optional(Type.Intersect([HlsIngestSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Channel.' })]),
    ),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'RotateChannelCredentialsResponse', deprecated: true },
)

export type RotateChannelCredentialsResponse = Static<typeof RotateChannelCredentialsResponseSchema>

export const RotateIngestEndpointCredentialsResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the Channel was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    HlsIngest: Type.Optional(Type.Intersect([HlsIngestSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Channel.' })]),
    ),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'RotateIngestEndpointCredentialsResponse' },
)

export type RotateIngestEndpointCredentialsResponse = Static<
  typeof RotateIngestEndpointCredentialsResponseSchema
>

export const UpdateChannelResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the Channel.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the Channel was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    HlsIngest: Type.Optional(Type.Intersect([HlsIngestSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the Channel.' })]),
    ),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'UpdateChannelResponse' },
)

export type UpdateChannelResponse = Static<typeof UpdateChannelResponseSchema>

export const UpdateOriginEndpointResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) assigned to the OriginEndpoint.' }),
      ]),
    ),
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    ChannelId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Channel the OriginEndpoint is associated with.' }),
      ]),
    ),
    CmafPackage: Type.Optional(Type.Intersect([CmafPackageSchema, Type.Any()])),
    CreatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time the OriginEndpoint was created.' }),
      ]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the OriginEndpoint.' }),
      ]),
    ),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the OriginEndpoint.' })]),
    ),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short string appended to the end of the OriginEndpoint URL.' }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
      ]),
    ),
    StartoverWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
    TimeDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The URL of the packaged OriginEndpoint for consumption.' }),
      ]),
    ),
    Whitelist: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateOriginEndpointResponse' },
)

export type UpdateOriginEndpointResponse = Static<typeof UpdateOriginEndpointResponseSchema>

export const CmafPackageCreateOrUpdateParametersSchema = Type.Object(
  {
    Encryption: Type.Optional(Type.Intersect([CmafEncryptionSchema, Type.Any()])),
    HlsManifests: Type.Optional(
      Type.Intersect([
        ListOfHlsManifestCreateOrUpdateParametersSchema,
        Type.Any({ description: 'A list of HLS manifest configurations' }),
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
    SegmentPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
        }),
      ]),
    ),
    StreamSelection: Type.Optional(Type.Intersect([StreamSelectionSchema, Type.Any()])),
  },
  {
    ref: 'CmafPackageCreateOrUpdateParameters',
    description: 'A Common Media Application Format (CMAF) packaging configuration.',
  },
)

export type CmafPackageCreateOrUpdateParameters = Static<
  typeof CmafPackageCreateOrUpdateParametersSchema
>

export const ConfigureLogsRequestSchema = Type.Object(
  {
    EgressAccessLogs: Type.Optional(Type.Intersect([EgressAccessLogsSchema, Type.Any()])),
    IngressAccessLogs: Type.Optional(Type.Intersect([IngressAccessLogsSchema, Type.Any()])),
  },
  { ref: 'ConfigureLogsRequest', description: 'the option to configure log subscription.' },
)

export type ConfigureLogsRequest = Static<typeof ConfigureLogsRequestSchema>

export const CreateChannelRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
      }),
    ]),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
  },
  { ref: 'CreateChannelRequest', description: 'A new Channel configuration.' },
)

export type CreateChannelRequest = Static<typeof CreateChannelRequestSchema>

export const CreateHarvestJobRequestSchema = Type.Object(
  {
    EndTime: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The end of the time-window which will be harvested\n' }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
      }),
    ]),
    OriginEndpointId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
      }),
    ]),
    S3Destination: Type.Intersect([S3DestinationSchema, Type.Any()]),
    StartTime: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The start of the time-window which will be harvested\n' }),
    ]),
  },
  {
    ref: 'CreateHarvestJobRequest',
    description: 'Configuration parameters used to create a new HarvestJob.',
  },
)

export type CreateHarvestJobRequest = Static<typeof CreateHarvestJobRequestSchema>

export const CreateOriginEndpointRequestSchema = Type.Object(
  {
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    ChannelId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
      }),
    ]),
    CmafPackage: Type.Optional(
      Type.Intersect([CmafPackageCreateOrUpdateParametersSchema, Type.Any()]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the OriginEndpoint.' }),
      ]),
    ),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
      }),
    ]),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
        }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
      ]),
    ),
    StartoverWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])),
    TimeDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Whitelist: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateOriginEndpointRequest',
    description: 'Configuration parameters used to create a new OriginEndpoint.',
  },
)

export type CreateOriginEndpointRequest = Static<typeof CreateOriginEndpointRequestSchema>

export const DeleteChannelRequestSchema = Type.Object({}, { ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = Static<typeof DeleteChannelRequestSchema>

export const DeleteOriginEndpointRequestSchema = Type.Object(
  {},
  { ref: 'DeleteOriginEndpointRequest' },
)

export type DeleteOriginEndpointRequest = Static<typeof DeleteOriginEndpointRequestSchema>

export const DescribeChannelRequestSchema = Type.Object({}, { ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = Static<typeof DescribeChannelRequestSchema>

export const DescribeHarvestJobRequestSchema = Type.Object({}, { ref: 'DescribeHarvestJobRequest' })

export type DescribeHarvestJobRequest = Static<typeof DescribeHarvestJobRequestSchema>

export const DescribeOriginEndpointRequestSchema = Type.Object(
  {},
  { ref: 'DescribeOriginEndpointRequest' },
)

export type DescribeOriginEndpointRequest = Static<typeof DescribeOriginEndpointRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListChannelsRequestSchema = Type.Object({}, { ref: 'ListChannelsRequest' })

export type ListChannelsRequest = Static<typeof ListChannelsRequestSchema>

export const ListHarvestJobsRequestSchema = Type.Object({}, { ref: 'ListHarvestJobsRequest' })

export type ListHarvestJobsRequest = Static<typeof ListHarvestJobsRequestSchema>

export const ListOriginEndpointsRequestSchema = Type.Object(
  {},
  { ref: 'ListOriginEndpointsRequest' },
)

export type ListOriginEndpointsRequest = Static<typeof ListOriginEndpointsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RotateChannelCredentialsRequestSchema = Type.Object(
  {},
  { ref: 'RotateChannelCredentialsRequest', deprecated: true },
)

export type RotateChannelCredentialsRequest = Static<typeof RotateChannelCredentialsRequestSchema>

export const RotateIngestEndpointCredentialsRequestSchema = Type.Object(
  {},
  { ref: 'RotateIngestEndpointCredentialsRequest' },
)

export type RotateIngestEndpointCredentialsRequest = Static<
  typeof RotateIngestEndpointCredentialsRequestSchema
>

export const TagResourceRequestSchema = Type.Object(
  { Tags: Type.Intersect([MapOfStringSchema, Type.Any()]) },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the Channel.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateChannelRequest',
    description: 'Configuration parameters used to update the Channel.',
  },
)

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

export const UpdateOriginEndpointRequestSchema = Type.Object(
  {
    Authorization: Type.Optional(Type.Intersect([AuthorizationSchema, Type.Any()])),
    CmafPackage: Type.Optional(
      Type.Intersect([CmafPackageCreateOrUpdateParametersSchema, Type.Any()]),
    ),
    DashPackage: Type.Optional(Type.Intersect([DashPackageSchema, Type.Any()])),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A short text description of the OriginEndpoint.' }),
      ]),
    ),
    HlsPackage: Type.Optional(Type.Intersect([HlsPackageSchema, Type.Any()])),
    ManifestName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A short string that will be appended to the end of the Endpoint URL.',
        }),
      ]),
    ),
    MssPackage: Type.Optional(Type.Intersect([MssPackageSchema, Type.Any()])),
    Origination: Type.Optional(
      Type.Intersect([
        OriginationSchema,
        Type.Any({
          description:
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        }),
      ]),
    ),
    StartoverWindowSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        }),
      ]),
    ),
    TimeDelaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        }),
      ]),
    ),
    Whitelist: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateOriginEndpointRequest',
    description: 'Configuration parameters used to update an existing OriginEndpoint.',
  },
)

export type UpdateOriginEndpointRequest = Static<typeof UpdateOriginEndpointRequestSchema>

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
