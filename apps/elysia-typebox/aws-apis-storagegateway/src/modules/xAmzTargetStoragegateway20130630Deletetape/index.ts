import { Elysia } from 'elysia'
import {
  DeleteTapeInputSchema,
  DeleteTapeOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  TapeARNSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeletetapeModel } from './model'

export const xAmzTargetStoragegateway20130630Deletetape = new Elysia()
  .model({
    DeleteTapeInput: DeleteTapeInputSchema,
    DeleteTapeOutput: DeleteTapeOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    TapeARN: TapeARNSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DeleteTape', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DeletetapeModel.DeleteTapeHeaders,
    body: 'DeleteTapeInput',
    response: {
      200: 'DeleteTapeOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified virtual tape. This operation is only supported in the tape gateway type.',
      operationId: 'DeleteTape',
    },
  })
