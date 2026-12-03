import { Elysia } from 'elysia'
import {
  DeleteTapeArchiveInputSchema,
  DeleteTapeArchiveOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  TapeARNSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeletetapearchiveModel } from './model'

export const xAmzTargetStoragegateway20130630Deletetapearchive = new Elysia()
  .model({
    DeleteTapeArchiveInput: DeleteTapeArchiveInputSchema,
    DeleteTapeArchiveOutput: DeleteTapeArchiveOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    TapeARN: TapeARNSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DeletetapearchiveModel.DeleteTapeArchiveHeaders,
    body: 'DeleteTapeArchiveInput',
    response: {
      200: 'DeleteTapeArchiveOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified virtual tape from the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.',
      operationId: 'DeleteTapeArchive',
    },
  })
