import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const analyzedResourceHandler = new Hono().post(
  '/analyzed-resource',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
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
  sValidator(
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
