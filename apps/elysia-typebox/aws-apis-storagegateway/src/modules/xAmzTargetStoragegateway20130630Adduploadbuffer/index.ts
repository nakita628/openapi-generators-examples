import { Elysia } from 'elysia'
import {
  AddUploadBufferInputSchema,
  AddUploadBufferOutputSchema,
  DiskIdSchema,
  DiskIdsSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630AdduploadbufferModel } from './model'

export const xAmzTargetStoragegateway20130630Adduploadbuffer = new Elysia()
  .model({
    AddUploadBufferInput: AddUploadBufferInputSchema,
    AddUploadBufferOutput: AddUploadBufferOutputSchema,
    DiskId: DiskIdSchema,
    DiskIds: DiskIdsSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630AdduploadbufferModel.AddUploadBufferHeaders,
    body: 'AddUploadBufferInput',
    response: {
      200: 'AddUploadBufferOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Configures one or more gateway local disks as upload buffer for a specified gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add upload buffer, and one or more disk IDs that you want to configure as upload buffer.</p>',
      operationId: 'AddUploadBuffer',
    },
  })
