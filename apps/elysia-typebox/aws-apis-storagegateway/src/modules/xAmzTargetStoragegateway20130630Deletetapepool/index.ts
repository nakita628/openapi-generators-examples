import { Elysia } from 'elysia'
import {
  DeleteTapePoolInputSchema,
  DeleteTapePoolOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  PoolARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeletetapepoolModel } from './model'

export const xAmzTargetStoragegateway20130630Deletetapepool = new Elysia()
  .model({
    DeleteTapePoolInput: DeleteTapePoolInputSchema,
    DeleteTapePoolOutput: DeleteTapePoolOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    PoolARN: PoolARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DeleteTapePool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DeletetapepoolModel.DeleteTapePoolHeaders,
    body: 'DeleteTapePoolInput',
    response: {
      200: 'DeleteTapePoolOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Delete a custom tape pool. A custom tape pool can only be deleted if there are no tapes in the pool and if there are no automatic tape creation policies that reference the custom tape pool.',
      operationId: 'DeleteTapePool',
    },
  })
