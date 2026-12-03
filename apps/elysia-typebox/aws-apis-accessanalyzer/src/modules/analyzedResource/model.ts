import { t, type UnwrapSchema } from 'elysia'

export const AnalyzedResourceModel = {
  ListAnalyzedResourcesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAnalyzedResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnalyzedResourcesBody: t.Object({
    analyzerArn: t.String({
      pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
      description:
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
    }),
    resourceType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of resource.', default: undefined },
      ),
    ),
    nextToken: t.Optional(
      t.String({ description: 'A token used for pagination of results returned.' }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of results to return in the response.',
      }),
    ),
  }),
} as const

export type AnalyzedResourceModel = {
  [k in keyof typeof AnalyzedResourceModel]: UnwrapSchema<(typeof AnalyzedResourceModel)[k]>
}
