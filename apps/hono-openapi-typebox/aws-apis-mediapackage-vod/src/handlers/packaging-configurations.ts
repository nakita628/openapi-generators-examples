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
  CreatePackagingConfigurationResponseSchema,
  CmafEncryptionSchema,
  ListOfHlsManifestSchema,
  BooleanSchema,
  IntegerSchema,
  ListOfDashManifestSchema,
  DashEncryptionSchema,
  ListOfPeriodTriggersElementSchema,
  SegmentTemplateFormatSchema,
  HlsEncryptionSchema,
  MssEncryptionSchema,
  ListOfMssManifestSchema,
  DeletePackagingConfigurationResponseSchema,
  DescribePackagingConfigurationResponseSchema,
  ListPackagingConfigurationsResponseSchema,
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

export const packagingConfigurationsHandler = new Hono()
  .get(
    '/packaging_configurations',
    describeRoute({
      operationId: 'ListPackagingConfigurations',
      description: 'Returns a collection of MediaPackage VOD PackagingConfiguration resources.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPackagingConfigurationsResponseSchema)),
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
          packagingGroupId: Type.Optional(Type.String()),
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
    '/packaging_configurations',
    describeRoute({
      operationId: 'CreatePackagingConfiguration',
      description: 'Creates a new MediaPackage VOD PackagingConfiguration resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePackagingConfigurationResponseSchema)),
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
          cmafPackage: Type.Optional(
            Type.Object(
              {
                Encryption: Type.Optional(Type.Intersect([CmafEncryptionSchema, Type.Any()])),
                HlsManifests: Type.Optional(
                  Type.Intersect([
                    ListOfHlsManifestSchema,
                    Type.Any({ description: 'A list of HLS manifest configurations.' }),
                  ]),
                ),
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
              { description: 'A CMAF packaging configuration.' },
            ),
          ),
          dashPackage: Type.Optional(
            Type.Object(
              {
                DashManifests: Type.Optional(
                  Type.Intersect([
                    ListOfDashManifestSchema,
                    Type.Any({ description: 'A list of DASH manifest configurations.' }),
                  ]),
                ),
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
                      description:
                        'When enabled, an I-Frame only stream will be included in the output.',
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
                description:
                  'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
              },
            ),
          ),
          hlsPackage: Type.Optional(
            Type.Object(
              {
                Encryption: Type.Optional(Type.Intersect([HlsEncryptionSchema, Type.Any()])),
                HlsManifests: Type.Optional(
                  Type.Intersect([
                    ListOfHlsManifestSchema,
                    Type.Any({ description: 'A list of HLS manifest configurations.' }),
                  ]),
                ),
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
              { description: 'An HTTP Live Streaming (HLS) packaging configuration.' },
            ),
          ),
          id: Type.String({ description: 'The ID of the PackagingConfiguration.' }),
          mssPackage: Type.Optional(
            Type.Object(
              {
                Encryption: Type.Optional(Type.Intersect([MssEncryptionSchema, Type.Any()])),
                MssManifests: Type.Optional(
                  Type.Intersect([
                    ListOfMssManifestSchema,
                    Type.Any({ description: 'A list of MSS manifest configurations.' }),
                  ]),
                ),
                SegmentDurationSeconds: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'The duration (in seconds) of each segment.' }),
                  ]),
                ),
              },
              { description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' },
            ),
          ),
          packagingGroupId: Type.String({ description: 'The ID of a PackagingGroup.' }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'A collection of tags associated with a resource',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packaging_configurations/:id',
    describeRoute({
      operationId: 'DescribePackagingConfiguration',
      description: 'Returns a description of a MediaPackage VOD PackagingConfiguration resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribePackagingConfigurationResponseSchema)),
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
  .delete(
    '/packaging_configurations/:id',
    describeRoute({
      operationId: 'DeletePackagingConfiguration',
      description: 'Deletes a MediaPackage VOD PackagingConfiguration resource.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeletePackagingConfigurationResponseSchema)),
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
