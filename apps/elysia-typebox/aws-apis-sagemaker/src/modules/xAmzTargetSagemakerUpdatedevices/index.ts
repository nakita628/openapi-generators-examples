import { Elysia, t } from 'elysia'
import {
  DeviceSchema,
  DeviceDescriptionSchema,
  DeviceNameSchema,
  DevicesSchema,
  EntityNameSchema,
  ThingNameSchema,
  UpdateDevicesRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatedevicesModel } from './model'

export const xAmzTargetSagemakerUpdatedevices = new Elysia()
  .model({
    Device: DeviceSchema,
    DeviceDescription: DeviceDescriptionSchema,
    DeviceName: DeviceNameSchema,
    Devices: DevicesSchema,
    EntityName: EntityNameSchema,
    ThingName: ThingNameSchema,
    UpdateDevicesRequest: UpdateDevicesRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateDevices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatedevicesModel.UpdateDevicesHeaders,
    body: 'UpdateDevicesRequest',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Updates one or more devices in a fleet.',
      operationId: 'UpdateDevices',
    },
  })
