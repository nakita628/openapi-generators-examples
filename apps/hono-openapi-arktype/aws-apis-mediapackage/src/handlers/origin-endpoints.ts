import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  UnprocessableEntityExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
  CreateOriginEndpointResponseSchema,
  CmafEncryptionSchema,
  ListOfHlsManifestCreateOrUpdateParametersSchema,
  IntegerSchema,
  StreamSelectionSchema,
  AdTriggersSchema,
  AdsOnDeliveryRestrictionsSchema,
  DashEncryptionSchema,
  BooleanSchema,
  ManifestLayoutSchema,
  ListOfPeriodTriggersElementSchema,
  ProfileSchema,
  SegmentTemplateFormatSchema,
  UtcTimingSchema,
  AdMarkersSchema,
  HlsEncryptionSchema,
  PlaylistTypeSchema,
  MssEncryptionSchema,
  DeleteOriginEndpointResponseSchema,
  DescribeOriginEndpointResponseSchema,
  ListOriginEndpointsResponseSchema,
  UpdateOriginEndpointResponseSchema,
} from '../components'

export const originEndpointsHandler = new Hono()
  .get(
    '/origin_endpoints',
    describeRoute({
      operationId: 'ListOriginEndpoints',
      description: 'Returns a collection of OriginEndpoint records.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListOriginEndpointsResponseSchema) } },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'channelId?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/origin_endpoints',
    describeRoute({
      operationId: 'CreateOriginEndpoint',
      description: 'Creates a new OriginEndpoint record.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateOriginEndpointResponseSchema) } },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'authorization?': type({
          'CdnIdentifierSecret?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
            ),
          ),
          'SecretsRoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
            ),
          ),
        }).describe('CDN Authorization credentials'),
        channelId: type('string').describe(
          'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
        ),
        'cmafPackage?': type({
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
        }).describe('A Common Media Application Format (CMAF) packaging configuration.'),
        'dashPackage?': type({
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
            type('unknown').describe(
              'Duration (in seconds) to delay live content before presentation.',
            ),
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
        }).describe('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
        'description?': type('string').describe('A short text description of the OriginEndpoint.'),
        'hlsPackage?': type({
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
        }).describe('An HTTP Live Streaming (HLS) packaging configuration.'),
        id: type('string').describe(
          'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
        ),
        'manifestName?': type('string').describe(
          'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
        ),
        'mssPackage?': type({
          'Encryption?': type(MssEncryptionSchema).and('unknown'),
          'ManifestWindowSeconds?': type(IntegerSchema).and(
            type('unknown').describe('The time window (in seconds) contained in each manifest.'),
          ),
          'SegmentDurationSeconds?': type(IntegerSchema).and(
            type('unknown').describe('The duration (in seconds) of each segment.'),
          ),
          'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
        }).describe('A Microsoft Smooth Streaming (MSS) packaging configuration.'),
        'origination?': type("'ALLOW' | 'DENY'").describe(
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        ),
        'startoverWindowSeconds?': type('number.integer').describe(
          'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
        'timeDelaySeconds?': type('number.integer').describe(
          'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        ),
        'whitelist?': type(StringSchema)
          .array()
          .describe(
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/origin_endpoints/:id',
    describeRoute({
      operationId: 'DescribeOriginEndpoint',
      description: 'Gets details about an existing OriginEndpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeOriginEndpointResponseSchema) },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/origin_endpoints/:id',
    describeRoute({
      operationId: 'UpdateOriginEndpoint',
      description: 'Updates an existing OriginEndpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateOriginEndpointResponseSchema) } },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'authorization?': type({
          'CdnIdentifierSecret?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
            ),
          ),
          'SecretsRoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
            ),
          ),
        }).describe('CDN Authorization credentials'),
        'cmafPackage?': type({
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
        }).describe('A Common Media Application Format (CMAF) packaging configuration.'),
        'dashPackage?': type({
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
            type('unknown').describe(
              'Duration (in seconds) to delay live content before presentation.',
            ),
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
        }).describe('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
        'description?': type('string').describe('A short text description of the OriginEndpoint.'),
        'hlsPackage?': type({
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
        }).describe('An HTTP Live Streaming (HLS) packaging configuration.'),
        'manifestName?': type('string').describe(
          'A short string that will be appended to the end of the Endpoint URL.',
        ),
        'mssPackage?': type({
          'Encryption?': type(MssEncryptionSchema).and('unknown'),
          'ManifestWindowSeconds?': type(IntegerSchema).and(
            type('unknown').describe('The time window (in seconds) contained in each manifest.'),
          ),
          'SegmentDurationSeconds?': type(IntegerSchema).and(
            type('unknown').describe('The duration (in seconds) of each segment.'),
          ),
          'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
        }).describe('A Microsoft Smooth Streaming (MSS) packaging configuration.'),
        'origination?': type("'ALLOW' | 'DENY'").describe(
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        ),
        'startoverWindowSeconds?': type('number.integer').describe(
          'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        ),
        'timeDelaySeconds?': type('number.integer').describe(
          'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        ),
        'whitelist?': type(StringSchema)
          .array()
          .describe(
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/origin_endpoints/:id',
    describeRoute({
      operationId: 'DeleteOriginEndpoint',
      description: 'Deletes an existing OriginEndpoint.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteOriginEndpointResponseSchema) } },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
