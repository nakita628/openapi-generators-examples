import { Elysia } from 'elysia'
import {
  DeleteParameterRequestSchema,
  DeleteParameterResultSchema,
  InternalServerErrorSchema,
  PSParameterNameSchema,
  ParameterNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteparameterModel } from './model'

export const xAmzTargetAmazonssmDeleteparameter = new Elysia()
  .model({
    DeleteParameterRequest: DeleteParameterRequestSchema,
    DeleteParameterResult: DeleteParameterResultSchema,
    InternalServerError: InternalServerErrorSchema,
    PSParameterName: PSParameterNameSchema,
    ParameterNotFound: ParameterNotFoundSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteParameter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteparameterModel.DeleteParameterHeaders,
    body: 'DeleteParameterRequest',
    response: {
      200: 'DeleteParameterResult',
      480: 'InternalServerError',
      481: 'ParameterNotFound',
    },
    detail: {
      tags: [],
      description:
        'Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
      operationId: 'DeleteParameter',
    },
  })
