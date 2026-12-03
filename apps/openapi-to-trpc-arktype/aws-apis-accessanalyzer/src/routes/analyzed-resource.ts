import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAnalyzedResourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const analyzedResourceRouter = t.router({
  postAnalyzedResource: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve a list of analyzed resources from.',
          ),
        'resourceType?': type(
          "'AWS::S3::Bucket' | 'AWS::IAM::Role' | 'AWS::SQS::Queue' | 'AWS::Lambda::Function' | 'AWS::Lambda::LayerVersion' | 'AWS::KMS::Key' | 'AWS::SecretsManager::Secret' | 'AWS::EFS::FileSystem' | 'AWS::EC2::Snapshot' | 'AWS::ECR::Repository' | 'AWS::RDS::DBSnapshot' | 'AWS::RDS::DBClusterSnapshot' | 'AWS::SNS::Topic'",
        ).describe('The type of resource.'),
      }),
    )
    .output(ListAnalyzedResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
