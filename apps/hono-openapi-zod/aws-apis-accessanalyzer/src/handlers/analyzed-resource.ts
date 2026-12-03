import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ListAnalyzedResourcesResponseSchema,
} from '../components'

export const analyzedResourceHandler = new Hono().post(
  '/analyzed-resource',
  describeRoute({
    operationId: 'ListAnalyzedResources',
    description:
      'Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer..',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAnalyzedResourcesResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
  validator(
    'json',
    z.object({
      analyzerArn: z
        .string()
        .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        }),
      resourceType: z
        .enum([
          'AWS::S3::Bucket',
          'AWS::IAM::Role',
          'AWS::SQS::Queue',
          'AWS::Lambda::Function',
          'AWS::Lambda::LayerVersion',
          'AWS::KMS::Key',
          'AWS::SecretsManager::Secret',
          'AWS::EFS::FileSystem',
          'AWS::EC2::Snapshot',
          'AWS::ECR::Repository',
          'AWS::RDS::DBSnapshot',
          'AWS::RDS::DBClusterSnapshot',
          'AWS::SNS::Topic',
        ])
        .meta({ description: 'The type of resource.' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({ description: 'A token used for pagination of results returned.' })
        .exactOptional(),
      maxResults: z
        .int()
        .meta({ description: 'The maximum number of results to return in the response.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
