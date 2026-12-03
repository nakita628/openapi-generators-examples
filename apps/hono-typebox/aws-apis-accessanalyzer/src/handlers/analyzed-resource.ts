import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const analyzedResourceHandler = new Hono().post(
  '/analyzed-resource',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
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
  tbValidator(
    'json',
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
  (c) => { throw new Error('Not implemented') },
)
