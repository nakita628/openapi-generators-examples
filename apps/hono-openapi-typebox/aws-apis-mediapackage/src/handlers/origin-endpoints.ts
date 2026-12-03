import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const originEndpointsHandler = new Hono()
  .get(
    '/origin_endpoints',
    describeRoute({
      operationId: 'ListOriginEndpoints',
      description: 'Returns a collection of OriginEndpoint records.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListOriginEndpointsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateOriginEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(
            Type.Object(
              {
                CdnIdentifierSecret: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
                    }),
                  ]),
                ),
                SecretsRoleArn: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
                    }),
                  ]),
                ),
              },
              { description: 'CDN Authorization credentials' },
            ),
          ),
          channelId: Type.String({
            description:
              'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
          }),
          cmafPackage: Type.Optional(
            Type.Object(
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
              { description: 'A Common Media Application Format (CMAF) packaging configuration.' },
            ),
          ),
          dashPackage: Type.Optional(
            Type.Object(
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
                      description:
                        'When enabled, an I-Frame only stream will be included in the output.',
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
                    Type.Any({
                      description: 'Time window (in seconds) contained in each manifest.',
                    }),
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
                      description:
                        'Duration (in seconds) to delay live content before presentation.',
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
                description:
                  'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
              },
            ),
          ),
          description: Type.Optional(
            Type.String({ description: 'A short text description of the OriginEndpoint.' }),
          ),
          hlsPackage: Type.Optional(
            Type.Object(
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
                      description:
                        'When enabled, an I-Frame only stream will be included in the output.',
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
                    Type.Any({
                      description: 'Time window (in seconds) contained in each parent manifest.',
                    }),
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
              { description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
            ),
          ),
          id: Type.String({
            description:
              'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
          }),
          manifestName: Type.Optional(
            Type.String({
              description:
                'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
            }),
          ),
          mssPackage: Type.Optional(
            Type.Object(
              {
                Encryption: Type.Optional(Type.Intersect([MssEncryptionSchema, Type.Any()])),
                ManifestWindowSeconds: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({
                      description: 'The time window (in seconds) contained in each manifest.',
                    }),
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
              { description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' },
            ),
          ),
          origination: Type.Optional(
            Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
              description:
                'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
            }),
          ),
          startoverWindowSeconds: Type.Optional(
            Type.Integer({
              description:
                'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'A collection of tags associated with a resource',
            }),
          ),
          timeDelaySeconds: Type.Optional(
            Type.Integer({
              description:
                'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
            }),
          ),
          whitelist: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeOriginEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateOriginEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(
            Type.Object(
              {
                CdnIdentifierSecret: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
                    }),
                  ]),
                ),
                SecretsRoleArn: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
                    }),
                  ]),
                ),
              },
              { description: 'CDN Authorization credentials' },
            ),
          ),
          cmafPackage: Type.Optional(
            Type.Object(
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
              { description: 'A Common Media Application Format (CMAF) packaging configuration.' },
            ),
          ),
          dashPackage: Type.Optional(
            Type.Object(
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
                      description:
                        'When enabled, an I-Frame only stream will be included in the output.',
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
                    Type.Any({
                      description: 'Time window (in seconds) contained in each manifest.',
                    }),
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
                      description:
                        'Duration (in seconds) to delay live content before presentation.',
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
                description:
                  'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
              },
            ),
          ),
          description: Type.Optional(
            Type.String({ description: 'A short text description of the OriginEndpoint.' }),
          ),
          hlsPackage: Type.Optional(
            Type.Object(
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
                      description:
                        'When enabled, an I-Frame only stream will be included in the output.',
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
                    Type.Any({
                      description: 'Time window (in seconds) contained in each parent manifest.',
                    }),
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
              { description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
            ),
          ),
          manifestName: Type.Optional(
            Type.String({
              description: 'A short string that will be appended to the end of the Endpoint URL.',
            }),
          ),
          mssPackage: Type.Optional(
            Type.Object(
              {
                Encryption: Type.Optional(Type.Intersect([MssEncryptionSchema, Type.Any()])),
                ManifestWindowSeconds: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({
                      description: 'The time window (in seconds) contained in each manifest.',
                    }),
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
              { description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' },
            ),
          ),
          origination: Type.Optional(
            Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
              description:
                'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
            }),
          ),
          startoverWindowSeconds: Type.Optional(
            Type.Integer({
              description:
                'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
            }),
          ),
          timeDelaySeconds: Type.Optional(
            Type.Integer({
              description:
                'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
            }),
          ),
          whitelist: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
            }),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteOriginEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnprocessableEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
