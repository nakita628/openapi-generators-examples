import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const analyzedResourceHandler = new Hono().post(
  '/analyzed-resource',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        analyzerArn: Schema.String.check(
          Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        ).annotate({
          description:
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
        }),
        resourceType: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({ description: 'The type of resource.' }),
        ),
        nextToken: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A token used for pagination of results returned.',
          }),
        ),
        maxResults: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The maximum number of results to return in the response.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
