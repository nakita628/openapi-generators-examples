import { Elysia } from 'elysia'
import {
  BranchSchema,
  CodeRepositoryArnSchema,
  CreationTimeSchema,
  DescribeCodeRepositoryInputSchema,
  DescribeCodeRepositoryOutputSchema,
  EntityNameSchema,
  GitConfigSchema,
  GitConfigUrlSchema,
  LastModifiedTimeSchema,
  SecretArnSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribecoderepositoryModel } from './model'

export const xAmzTargetSagemakerDescribecoderepository = new Elysia()
  .model({
    Branch: BranchSchema,
    CodeRepositoryArn: CodeRepositoryArnSchema,
    CreationTime: CreationTimeSchema,
    DescribeCodeRepositoryInput: DescribeCodeRepositoryInputSchema,
    DescribeCodeRepositoryOutput: DescribeCodeRepositoryOutputSchema,
    EntityName: EntityNameSchema,
    GitConfig: GitConfigSchema,
    GitConfigUrl: GitConfigUrlSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    SecretArn: SecretArnSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeCodeRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribecoderepositoryModel.DescribeCodeRepositoryHeaders,
    body: 'DescribeCodeRepositoryInput',
    response: { 200: 'DescribeCodeRepositoryOutput' },
    detail: {
      tags: [],
      description: 'Gets details about the specified Git repository.',
      operationId: 'DescribeCodeRepository',
    },
  })
