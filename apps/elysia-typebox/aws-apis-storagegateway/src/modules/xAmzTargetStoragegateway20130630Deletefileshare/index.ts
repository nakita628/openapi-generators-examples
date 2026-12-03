import { Elysia } from 'elysia'
import {
  DeleteFileShareInputSchema,
  DeleteFileShareOutputSchema,
  FileShareARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  BooleanSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeletefileshareModel } from './model'

export const xAmzTargetStoragegateway20130630Deletefileshare = new Elysia()
  .model({
    DeleteFileShareInput: DeleteFileShareInputSchema,
    DeleteFileShareOutput: DeleteFileShareOutputSchema,
    FileShareARN: FileShareARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Boolean: BooleanSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DeleteFileShare', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DeletefileshareModel.DeleteFileShareHeaders,
    body: 'DeleteFileShareInput',
    response: {
      200: 'DeleteFileShareOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Deletes a file share from an S3 File Gateway. This operation is only supported for S3 File Gateways.',
      operationId: 'DeleteFileShare',
    },
  })
