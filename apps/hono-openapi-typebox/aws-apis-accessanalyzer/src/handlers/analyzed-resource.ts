import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ListAnalyzedResourcesResponseSchema,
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

export const analyzedResourceHandler = new Hono().post(
  '/analyzed-resource',
  describeRoute({
    operationId: 'ListAnalyzedResources',
    description:
      'Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer..',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListAnalyzedResourcesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '482': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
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
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        analyzerArn: Type.String({
          pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        }),
        resourceType: Type.Optional(
          Type.Union(
            [
              Type.Literal('AWS::S3::Bucket'),
              Type.Literal('AWS::IAM::Role'),
              Type.Literal('AWS::SQS::Queue'),
              Type.Literal('AWS::Lambda::Function'),
              Type.Literal('AWS::Lambda::LayerVersion'),
              Type.Literal('AWS::KMS::Key'),
              Type.Literal('AWS::SecretsManager::Secret'),
              Type.Literal('AWS::EFS::FileSystem'),
              Type.Literal('AWS::EC2::Snapshot'),
              Type.Literal('AWS::ECR::Repository'),
              Type.Literal('AWS::RDS::DBSnapshot'),
              Type.Literal('AWS::RDS::DBClusterSnapshot'),
              Type.Literal('AWS::SNS::Topic'),
            ],
            { description: 'The type of resource.' },
          ),
        ),
        nextToken: Type.Optional(
          Type.String({ description: 'A token used for pagination of results returned.' }),
        ),
        maxResults: Type.Optional(
          Type.Integer({ description: 'The maximum number of results to return in the response.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
