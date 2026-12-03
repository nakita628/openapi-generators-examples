import { Elysia } from 'elysia'
import {
  AddWorkingStorageInputSchema,
  AddWorkingStorageOutputSchema,
  DiskIdSchema,
  DiskIdsSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630AddworkingstorageModel } from './model'

export const xAmzTargetStoragegateway20130630Addworkingstorage = new Elysia()
  .model({
    AddWorkingStorageInput: AddWorkingStorageInputSchema,
    AddWorkingStorageOutput: AddWorkingStorageOutputSchema,
    DiskId: DiskIdSchema,
    DiskIds: DiskIdsSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630AddworkingstorageModel.AddWorkingStorageHeaders,
    body: 'AddWorkingStorageInput',
    response: {
      200: 'AddWorkingStorageOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Configures one or more gateway local disks as working storage for a gateway. This operation is only supported in the stored volume gateway type. This operation is deprecated in cached volume API version 20120630. Use <a>AddUploadBuffer</a> instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the <a>AddUploadBuffer</a> operation to add upload buffer to a stored volume gateway.</p> </note> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add working storage, and one or more disk IDs that you want to configure as working storage.</p>',
      operationId: 'AddWorkingStorage',
    },
  })
