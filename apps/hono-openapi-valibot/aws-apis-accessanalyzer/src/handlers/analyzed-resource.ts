import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      analyzerArn: v.pipe(
        v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
        v.description(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        ),
      ),
      resourceType: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of resource.'),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.description('A token used for pagination of results returned.')),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The maximum number of results to return in the response.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
