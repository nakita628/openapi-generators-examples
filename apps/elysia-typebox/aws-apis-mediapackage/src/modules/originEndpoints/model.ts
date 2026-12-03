import { t, type UnwrapSchema } from 'elysia'
import {
  AdMarkersSchema,
  AdTriggersSchema,
  AdsOnDeliveryRestrictionsSchema,
  CmafEncryptionSchema,
  DashEncryptionSchema,
  HlsEncryptionSchema,
  ManifestLayoutSchema,
  MssEncryptionSchema,
  PlaylistTypeSchema,
  ProfileSchema,
  SegmentTemplateFormatSchema,
  StreamSelectionSchema,
  UtcTimingSchema,
  BooleanSchema,
  IntegerSchema,
  ListOfHlsManifestCreateOrUpdateParametersSchema,
  ListOfPeriodTriggersElementSchema,
  StringSchema,
} from '../../components/schemas'

export const OriginEndpointsModel = {
  ListOriginEndpointsQuery: t.Object({
    channelId: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListOriginEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOriginEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateOriginEndpointBody: t.Object({
    authorization: t.Optional(
      t.Object(
        {
          CdnIdentifierSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecretsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'CDN Authorization credentials' },
      ),
    ),
    channelId: t.String({
      description:
        'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
    }),
    cmafPackage: t.Optional(
      t.Object(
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
      ),
    ),
    dashPackage: t.Optional(
      t.Object(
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
          SegmentTemplateFormat: t.Optional(
            t.Intersect([SegmentTemplateFormatSchema, t.Unknown()]),
          ),
          StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
          SuggestedPresentationDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          UtcTiming: t.Optional(t.Intersect([UtcTimingSchema, t.Unknown()])),
          UtcTimingUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.' },
      ),
    ),
    description: t.Optional(
      t.String({ description: 'A short text description of the OriginEndpoint.' }),
    ),
    hlsPackage: t.Optional(
      t.Object(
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
      ),
    ),
    id: t.String({
      description:
        'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
    }),
    manifestName: t.Optional(
      t.String({
        description:
          'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
      }),
    ),
    mssPackage: t.Optional(
      t.Object(
        {
          Encryption: t.Optional(t.Intersect([MssEncryptionSchema, t.Unknown()])),
          ManifestWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
        },
        { description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' },
      ),
    ),
    origination: t.Optional(
      t.UnionEnum(['ALLOW', 'DENY'], {
        description:
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        default: undefined,
      }),
    ),
    startoverWindowSeconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'A collection of tags associated with a resource',
      }),
    ),
    timeDelaySeconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
      }),
    ),
    whitelist: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
      }),
    ),
  }),
  DescribeOriginEndpointParams: t.Object({ id: t.String() }),
  DescribeOriginEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOriginEndpointParams: t.Object({ id: t.String() }),
  UpdateOriginEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateOriginEndpointBody: t.Object({
    authorization: t.Optional(
      t.Object(
        {
          CdnIdentifierSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecretsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'CDN Authorization credentials' },
      ),
    ),
    cmafPackage: t.Optional(
      t.Object(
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
      ),
    ),
    dashPackage: t.Optional(
      t.Object(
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
          SegmentTemplateFormat: t.Optional(
            t.Intersect([SegmentTemplateFormatSchema, t.Unknown()]),
          ),
          StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
          SuggestedPresentationDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          UtcTiming: t.Optional(t.Intersect([UtcTimingSchema, t.Unknown()])),
          UtcTimingUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.' },
      ),
    ),
    description: t.Optional(
      t.String({ description: 'A short text description of the OriginEndpoint.' }),
    ),
    hlsPackage: t.Optional(
      t.Object(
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
      ),
    ),
    manifestName: t.Optional(
      t.String({
        description: 'A short string that will be appended to the end of the Endpoint URL.',
      }),
    ),
    mssPackage: t.Optional(
      t.Object(
        {
          Encryption: t.Optional(t.Intersect([MssEncryptionSchema, t.Unknown()])),
          ManifestWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          SegmentDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          StreamSelection: t.Optional(t.Intersect([StreamSelectionSchema, t.Unknown()])),
        },
        { description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' },
      ),
    ),
    origination: t.Optional(
      t.UnionEnum(['ALLOW', 'DENY'], {
        description:
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        default: undefined,
      }),
    ),
    startoverWindowSeconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
      }),
    ),
    timeDelaySeconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
      }),
    ),
    whitelist: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
      }),
    ),
  }),
  DeleteOriginEndpointParams: t.Object({ id: t.String() }),
  DeleteOriginEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type OriginEndpointsModel = {
  [k in keyof typeof OriginEndpointsModel]: UnwrapSchema<(typeof OriginEndpointsModel)[k]>
}
