import { Elysia } from 'elysia'
import {
  CancelRetrievalInputSchema,
  CancelRetrievalOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  TapeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CancelretrievalModel } from './model'

export const xAmzTargetStoragegateway20130630Cancelretrieval = new Elysia()
  .model({
    CancelRetrievalInput: CancelRetrievalInputSchema,
    CancelRetrievalOutput: CancelRetrievalOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    TapeARN: TapeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.CancelRetrieval', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630CancelretrievalModel.CancelRetrievalHeaders,
    body: 'CancelRetrievalInput',
    response: {
      200: 'CancelRetrievalOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Cancels retrieval of a virtual tape from the virtual tape shelf (VTS) to a gateway after the retrieval process is initiated. The virtual tape is returned to the VTS. This operation is only supported in the tape gateway type.',
      operationId: 'CancelRetrieval',
    },
  })
