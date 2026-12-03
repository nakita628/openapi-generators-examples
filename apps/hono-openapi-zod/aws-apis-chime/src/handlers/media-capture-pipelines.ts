import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  CreateMediaCapturePipelineResponseSchema,
  SourceConfigurationSchema,
  ArtifactsConfigurationSchema,
  GetMediaCapturePipelineResponseSchema,
  ListMediaCapturePipelinesResponseSchema,
} from '../components'

export const mediaCapturePipelinesHandler = new Hono()
  .get(
    '/media-capture-pipelines',
    describeRoute({
      operationId: 'ListMediaCapturePipelines',
      description: 'Returns a list of media capture pipelines.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListMediaCapturePipelinesResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(99),
          )
          .exactOptional(),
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
    '/media-capture-pipelines',
    describeRoute({
      operationId: 'CreateMediaCapturePipeline',
      description: 'Creates a media capture pipeline.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateMediaCapturePipelineResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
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
        SourceType: z
          .literal('ChimeSdkMeeting')
          .meta({
            description:
              'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
          }),
        SourceArn: z
          .string()
          .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .min(1)
          .max(1024)
          .meta({ description: 'ARN of the source from which the media artifacts are captured.' }),
        SinkType: z
          .literal('S3Bucket')
          .meta({
            description:
              'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
          }),
        SinkArn: z
          .string()
          .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .min(1)
          .max(1024)
          .meta({ description: 'The ARN of the sink type.' }),
        ClientRequestToken: z
          .string()
          .regex(/[-_a-zA-Z0-9]*/)
          .min(2)
          .max(64)
          .meta({
            description:
              'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
          })
          .exactOptional(),
        ChimeSdkMeetingConfiguration: z
          .object({
            SourceConfiguration: z
              .intersection(
                SourceConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'The source configuration for a specified media capture pipeline.',
                  }),
              )
              .exactOptional(),
            ArtifactsConfiguration: z
              .intersection(
                ArtifactsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The configuration for the artifacts in an Amazon Chime SDK meeting.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media-capture-pipelines/:mediaPipelineId',
    describeRoute({
      operationId: 'GetMediaCapturePipeline',
      description: 'Gets an existing media capture pipeline.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetMediaCapturePipelineResponseSchema) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
  .delete(
    '/media-capture-pipelines/:mediaPipelineId',
    describeRoute({
      operationId: 'DeleteMediaCapturePipeline',
      description: 'Deletes the media capture pipeline.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        mediaPipelineId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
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
