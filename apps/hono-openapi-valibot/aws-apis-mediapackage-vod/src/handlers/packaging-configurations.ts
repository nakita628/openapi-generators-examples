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
      v.partial(
        v.object({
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
          packagingGroupId: v.string(),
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
        cmafPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Encryption: v.intersect([CmafEncryptionSchema, v.any()]),
                HlsManifests: v.intersect([
                  ListOfHlsManifestSchema,
                  v.pipe(v.any(), v.description('A list of HLS manifest configurations.')),
                ]),
                IncludeEncoderConfigurationInSegments: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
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
              }),
            ),
            v.description('A CMAF packaging configuration.'),
          ),
        ),
        dashPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DashManifests: v.intersect([
                  ListOfDashManifestSchema,
                  v.pipe(v.any(), v.description('A list of DASH manifest configurations.')),
                ]),
                Encryption: v.intersect([DashEncryptionSchema, v.any()]),
                IncludeEncoderConfigurationInSegments: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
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
                PeriodTriggers: v.intersect([
                  ListOfPeriodTriggersElementSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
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
              }),
            ),
            v.description('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
          ),
        ),
        hlsPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Encryption: v.intersect([HlsEncryptionSchema, v.any()]),
                HlsManifests: v.intersect([
                  ListOfHlsManifestSchema,
                  v.pipe(v.any(), v.description('A list of HLS manifest configurations.')),
                ]),
                IncludeDvbSubtitles: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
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
        id: v.pipe(v.string(), v.description('The ID of the PackagingConfiguration.')),
        mssPackage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Encryption: v.intersect([MssEncryptionSchema, v.any()]),
                MssManifests: v.intersect([
                  ListOfMssManifestSchema,
                  v.pipe(v.any(), v.description('A list of MSS manifest configurations.')),
                ]),
                SegmentDurationSeconds: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The duration (in seconds) of each segment.')),
                ]),
              }),
            ),
            v.description('A Microsoft Smooth Streaming (MSS) PackagingConfiguration.'),
          ),
        ),
        packagingGroupId: v.pipe(v.string(), v.description('The ID of a PackagingGroup.')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('A collection of tags associated with a resource'),
          ),
        ),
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
