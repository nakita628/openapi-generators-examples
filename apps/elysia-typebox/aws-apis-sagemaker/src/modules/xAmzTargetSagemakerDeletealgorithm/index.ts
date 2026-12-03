import { Elysia, t } from 'elysia'
import { DeleteAlgorithmInputSchema, EntityNameSchema } from '../../components/schemas'
import { XAmzTargetSagemakerDeletealgorithmModel } from './model'

export const xAmzTargetSagemakerDeletealgorithm = new Elysia()
  .model({ DeleteAlgorithmInput: DeleteAlgorithmInputSchema, EntityName: EntityNameSchema })
  .post('/#X-Amz-Target=SageMaker.DeleteAlgorithm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletealgorithmModel.DeleteAlgorithmHeaders,
    body: 'DeleteAlgorithmInput',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Removes the specified algorithm from your account.',
      operationId: 'DeleteAlgorithm',
    },
  })
