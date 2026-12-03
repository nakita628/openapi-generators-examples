import { Elysia } from 'elysia'
import {
  CodeRepositoryArnSchema,
  EntityNameSchema,
  GitConfigForUpdateSchema,
  SecretArnSchema,
  UpdateCodeRepositoryInputSchema,
  UpdateCodeRepositoryOutputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatecoderepositoryModel } from './model'

export const xAmzTargetSagemakerUpdatecoderepository = new Elysia()
  .model({
    CodeRepositoryArn: CodeRepositoryArnSchema,
    EntityName: EntityNameSchema,
    GitConfigForUpdate: GitConfigForUpdateSchema,
    SecretArn: SecretArnSchema,
    UpdateCodeRepositoryInput: UpdateCodeRepositoryInputSchema,
    UpdateCodeRepositoryOutput: UpdateCodeRepositoryOutputSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateCodeRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatecoderepositoryModel.UpdateCodeRepositoryHeaders,
    body: 'UpdateCodeRepositoryInput',
    response: { 200: 'UpdateCodeRepositoryOutput' },
    detail: {
      tags: [],
      description: 'Updates the specified Git repository with the specified values.',
      operationId: 'UpdateCodeRepository',
    },
  })
