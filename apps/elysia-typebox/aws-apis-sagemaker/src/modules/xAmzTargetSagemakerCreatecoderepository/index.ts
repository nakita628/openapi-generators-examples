import { Elysia } from 'elysia'
import {
  BranchSchema,
  CodeRepositoryArnSchema,
  CreateCodeRepositoryInputSchema,
  CreateCodeRepositoryOutputSchema,
  EntityNameSchema,
  GitConfigSchema,
  GitConfigUrlSchema,
  SecretArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatecoderepositoryModel } from './model'

export const xAmzTargetSagemakerCreatecoderepository = new Elysia()
  .model({
    Branch: BranchSchema,
    CodeRepositoryArn: CodeRepositoryArnSchema,
    CreateCodeRepositoryInput: CreateCodeRepositoryInputSchema,
    CreateCodeRepositoryOutput: CreateCodeRepositoryOutputSchema,
    EntityName: EntityNameSchema,
    GitConfig: GitConfigSchema,
    GitConfigUrl: GitConfigUrlSchema,
    SecretArn: SecretArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateCodeRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatecoderepositoryModel.CreateCodeRepositoryHeaders,
    body: 'CreateCodeRepositoryInput',
    response: { 200: 'CreateCodeRepositoryOutput' },
    detail: {
      tags: [],
      description:
        '<p>Creates a Git repository as a resource in your SageMaker account. You can associate the repository with notebook instances so that you can use Git source control for the notebooks you create. The Git repository is a resource in your SageMaker account, so it can be associated with more than one notebook instance, and it persists independently from the lifecycle of any notebook instances it is associated with.</p> <p>The repository can be hosted either in <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html">Amazon Web Services CodeCommit</a> or in any other Git repository.</p>',
      operationId: 'CreateCodeRepository',
    },
  })
