import { Elysia, t } from 'elysia'
import { DeleteCodeRepositoryInputSchema, EntityNameSchema } from '../../components/schemas'
import { XAmzTargetSagemakerDeletecoderepositoryModel } from './model'

export const xAmzTargetSagemakerDeletecoderepository = new Elysia()
  .model({
    DeleteCodeRepositoryInput: DeleteCodeRepositoryInputSchema,
    EntityName: EntityNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteCodeRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletecoderepositoryModel.DeleteCodeRepositoryHeaders,
    body: 'DeleteCodeRepositoryInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Git repository from your account.',
      operationId: 'DeleteCodeRepository',
    },
  })
