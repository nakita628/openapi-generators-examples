import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(ListPackagingConfigurationsResponseSchema) },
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
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        packagingGroupId: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(CreatePackagingConfigurationResponseSchema) },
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
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
                    description:
                      'When enabled, an I-Frame only stream will be included in the output.',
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
            'application/json': { schema: resolver(DescribePackagingConfigurationResponseSchema) },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(DeletePackagingConfigurationResponseSchema) },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
