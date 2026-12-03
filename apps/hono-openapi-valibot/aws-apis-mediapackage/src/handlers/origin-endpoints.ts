import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          channelId: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        authorization: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CdnIdentifierSecret: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
                    ),
                  ),
                ]),
                SecretsRoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('CDN Authorization credentials'),
          ),
        ),
        channelId: v.pipe(
          v.string(),
          v.description(
            'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
          ),
        ),
        cmafPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Encryption: v.intersect([CmafEncryptionSchema, v.any()]),
                HlsManifests: v.intersect([
                  ListOfHlsManifestCreateOrUpdateParametersSchema,
                  v.pipe(v.any(), v.description('A list of HLS manifest configurations')),
                ]),
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                    ),
                  ),
                ]),
                SegmentPrefix: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
                    ),
                  ),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
              }),
            ),
            v.description('A Common Media Application Format (CMAF) packaging configuration.'),
          ),
        ),
        dashPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdTriggers: v.intersect([AdTriggersSchema, v.any()]),
                AdsOnDeliveryRestrictions: v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()]),
                Encryption: v.intersect([DashEncryptionSchema, v.any()]),
                IncludeIframeOnlyStream: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, an I-Frame only stream will be included in the output.',
                    ),
                  ),
                ]),
                ManifestLayout: v.intersect([
                  ManifestLayoutSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
                    ),
                  ),
                ]),
                ManifestWindowSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('Time window (in seconds) contained in each manifest.'),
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
                MinUpdatePeriodSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
                    ),
                  ),
                ]),
                PeriodTriggers: v.intersect([
                  ListOfPeriodTriggersElementSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
                    ),
                  ),
                ]),
                Profile: v.intersect([
                  ProfileSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
                    ),
                  ),
                ]),
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                    ),
                  ),
                ]),
                SegmentTemplateFormat: v.intersect([
                  SegmentTemplateFormatSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
                    ),
                  ),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
                SuggestedPresentationDelaySeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) to delay live content before presentation.',
                    ),
                  ),
                ]),
                UtcTiming: v.intersect([
                  UtcTimingSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
                    ),
                  ),
                ]),
                UtcTimingUri: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A short text description of the OriginEndpoint.')),
        ),
        hlsPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdMarkers: v.intersect([
                  AdMarkersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
                    ),
                  ),
                ]),
                AdTriggers: v.intersect([AdTriggersSchema, v.any()]),
                AdsOnDeliveryRestrictions: v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()]),
                Encryption: v.intersect([HlsEncryptionSchema, v.any()]),
                IncludeDvbSubtitles: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
                    ),
                  ),
                ]),
                IncludeIframeOnlyStream: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, an I-Frame only stream will be included in the output.',
                    ),
                  ),
                ]),
                PlaylistType: v.intersect([
                  PlaylistTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
                    ),
                  ),
                ]),
                PlaylistWindowSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('Time window (in seconds) contained in each parent manifest.'),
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
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
                    ),
                  ),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
                UseAudioRenditionGroup: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, audio streams will be placed in rendition groups in the output.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An HTTP Live Streaming (HLS) packaging configuration.'),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
          ),
        ),
        manifestName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
            ),
          ),
        ),
        mssPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Encryption: v.intersect([MssEncryptionSchema, v.any()]),
                ManifestWindowSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('The time window (in seconds) contained in each manifest.'),
                  ),
                ]),
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The duration (in seconds) of each segment.')),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
              }),
            ),
            v.description('A Microsoft Smooth Streaming (MSS) packaging configuration.'),
          ),
        ),
        origination: v.optional(
          v.pipe(
            v.picklist(['ALLOW', 'DENY']),
            v.description(
              'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
            ),
          ),
        ),
        startoverWindowSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('A collection of tags associated with a resource'),
          ),
        ),
        timeDelaySeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
            ),
          ),
        ),
        whitelist: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
            ),
          ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          authorization: v.pipe(
            v.partial(
              v.object({
                CdnIdentifierSecret: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
                    ),
                  ),
                ]),
                SecretsRoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('CDN Authorization credentials'),
          ),
          cmafPackage: v.pipe(
            v.partial(
              v.object({
                Encryption: v.intersect([CmafEncryptionSchema, v.any()]),
                HlsManifests: v.intersect([
                  ListOfHlsManifestCreateOrUpdateParametersSchema,
                  v.pipe(v.any(), v.description('A list of HLS manifest configurations')),
                ]),
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                    ),
                  ),
                ]),
                SegmentPrefix: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
                    ),
                  ),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
              }),
            ),
            v.description('A Common Media Application Format (CMAF) packaging configuration.'),
          ),
          dashPackage: v.pipe(
            v.partial(
              v.object({
                AdTriggers: v.intersect([AdTriggersSchema, v.any()]),
                AdsOnDeliveryRestrictions: v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()]),
                Encryption: v.intersect([DashEncryptionSchema, v.any()]),
                IncludeIframeOnlyStream: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, an I-Frame only stream will be included in the output.',
                    ),
                  ),
                ]),
                ManifestLayout: v.intersect([
                  ManifestLayoutSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
                    ),
                  ),
                ]),
                ManifestWindowSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('Time window (in seconds) contained in each manifest.'),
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
                MinUpdatePeriodSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
                    ),
                  ),
                ]),
                PeriodTriggers: v.intersect([
                  ListOfPeriodTriggersElementSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
                    ),
                  ),
                ]),
                Profile: v.intersect([
                  ProfileSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
                    ),
                  ),
                ]),
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                    ),
                  ),
                ]),
                SegmentTemplateFormat: v.intersect([
                  SegmentTemplateFormatSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
                    ),
                  ),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
                SuggestedPresentationDelaySeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) to delay live content before presentation.',
                    ),
                  ),
                ]),
                UtcTiming: v.intersect([
                  UtcTimingSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
                    ),
                  ),
                ]),
                UtcTimingUri: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
          ),
          description: v.pipe(
            v.string(),
            v.description('A short text description of the OriginEndpoint.'),
          ),
          hlsPackage: v.pipe(
            v.partial(
              v.object({
                AdMarkers: v.intersect([
                  AdMarkersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
                    ),
                  ),
                ]),
                AdTriggers: v.intersect([AdTriggersSchema, v.any()]),
                AdsOnDeliveryRestrictions: v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()]),
                Encryption: v.intersect([HlsEncryptionSchema, v.any()]),
                IncludeDvbSubtitles: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
                    ),
                  ),
                ]),
                IncludeIframeOnlyStream: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, an I-Frame only stream will be included in the output.',
                    ),
                  ),
                ]),
                PlaylistType: v.intersect([
                  PlaylistTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
                    ),
                  ),
                ]),
                PlaylistWindowSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('Time window (in seconds) contained in each parent manifest.'),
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
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
                    ),
                  ),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
                UseAudioRenditionGroup: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, audio streams will be placed in rendition groups in the output.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An HTTP Live Streaming (HLS) packaging configuration.'),
          ),
          manifestName: v.pipe(
            v.string(),
            v.description('A short string that will be appended to the end of the Endpoint URL.'),
          ),
          mssPackage: v.pipe(
            v.partial(
              v.object({
                Encryption: v.intersect([MssEncryptionSchema, v.any()]),
                ManifestWindowSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('The time window (in seconds) contained in each manifest.'),
                  ),
                ]),
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The duration (in seconds) of each segment.')),
                ]),
                StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
              }),
            ),
            v.description('A Microsoft Smooth Streaming (MSS) packaging configuration.'),
          ),
          origination: v.pipe(
            v.picklist(['ALLOW', 'DENY']),
            v.description(
              'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
            ),
          ),
          startoverWindowSeconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
            ),
          ),
          timeDelaySeconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
            ),
          ),
          whitelist: v.pipe(
            v.array(StringSchema),
            v.description(
              'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
