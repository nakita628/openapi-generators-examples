import { Elysia } from 'elysia'
import {
  CancelArchivalInputSchema,
  CancelArchivalOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  TapeARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630CancelarchivalModel } from './model'

export const xAmzTargetStoragegateway20130630Cancelarchival = new Elysia()
  .model({
    CancelArchivalInput: CancelArchivalInputSchema,
    CancelArchivalOutput: CancelArchivalOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    TapeARN: TapeARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.CancelArchival', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630CancelarchivalModel.CancelArchivalHeaders,
    body: 'CancelArchivalInput',
    response: {
      200: 'CancelArchivalOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Cancels archiving of a virtual tape to the virtual tape shelf (VTS) after the archiving process is initiated. This operation is only supported in the tape gateway type.',
      operationId: 'CancelArchival',
    },
  })
