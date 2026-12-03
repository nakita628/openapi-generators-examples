import { Elysia } from 'elysia'
import {
  DeviceTypeSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  UpdateVTLDeviceTypeInputSchema,
  UpdateVTLDeviceTypeOutputSchema,
  VTLDeviceARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatevtldevicetypeModel } from './model'

export const xAmzTargetStoragegateway20130630Updatevtldevicetype = new Elysia()
  .model({
    DeviceType: DeviceTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    UpdateVTLDeviceTypeInput: UpdateVTLDeviceTypeInputSchema,
    UpdateVTLDeviceTypeOutput: UpdateVTLDeviceTypeOutputSchema,
    VTLDeviceARN: VTLDeviceARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630UpdatevtldevicetypeModel.UpdateVTLDeviceTypeHeaders,
    body: 'UpdateVTLDeviceTypeInput',
    response: {
      200: 'UpdateVTLDeviceTypeOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Updates the type of medium changer in a tape gateway. When you activate a tape gateway, you select a medium changer type for the tape gateway. This operation enables you to select a different type of medium changer after a tape gateway is activated. This operation is only supported in the tape gateway type.',
      operationId: 'UpdateVTLDeviceType',
    },
  })
