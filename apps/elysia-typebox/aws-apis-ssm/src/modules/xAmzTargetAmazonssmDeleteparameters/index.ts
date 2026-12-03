import { Elysia } from 'elysia'
import {
  DeleteParametersRequestSchema,
  DeleteParametersResultSchema,
  InternalServerErrorSchema,
  PSParameterNameSchema,
  ParameterNameListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteparametersModel } from './model'

export const xAmzTargetAmazonssmDeleteparameters = new Elysia()
  .model({
    DeleteParametersRequest: DeleteParametersRequestSchema,
    DeleteParametersResult: DeleteParametersResultSchema,
    InternalServerError: InternalServerErrorSchema,
    PSParameterName: PSParameterNameSchema,
    ParameterNameList: ParameterNameListSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteParameters', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteparametersModel.DeleteParametersHeaders,
    body: 'DeleteParametersRequest',
    response: { 200: 'DeleteParametersResult', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        'Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
      operationId: 'DeleteParameters',
    },
  })
