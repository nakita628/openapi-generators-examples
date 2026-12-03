import { Elysia, t } from 'elysia'
import {
  DeregisterDevicesRequestSchema,
  DeviceNameSchema,
  DeviceNamesSchema,
  EntityNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeregisterdevicesModel } from './model'

export const xAmzTargetSagemakerDeregisterdevices = new Elysia()
  .model({
    DeregisterDevicesRequest: DeregisterDevicesRequestSchema,
    DeviceName: DeviceNameSchema,
    DeviceNames: DeviceNamesSchema,
    EntityName: EntityNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeregisterDevices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeregisterdevicesModel.DeregisterDevicesHeaders,
    body: 'DeregisterDevicesRequest',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters the specified devices. After you deregister a device, you will need to re-register the devices.',
      operationId: 'DeregisterDevices',
    },
  })
