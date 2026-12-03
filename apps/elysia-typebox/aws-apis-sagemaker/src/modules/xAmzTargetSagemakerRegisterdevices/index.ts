import { Elysia, t } from 'elysia'
import {
  DeviceSchema,
  DeviceDescriptionSchema,
  DeviceNameSchema,
  DevicesSchema,
  EntityNameSchema,
  RegisterDevicesRequestSchema,
  ResourceLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThingNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerRegisterdevicesModel } from './model'

export const xAmzTargetSagemakerRegisterdevices = new Elysia()
  .model({
    Device: DeviceSchema,
    DeviceDescription: DeviceDescriptionSchema,
    DeviceName: DeviceNameSchema,
    Devices: DevicesSchema,
    EntityName: EntityNameSchema,
    RegisterDevicesRequest: RegisterDevicesRequestSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThingName: ThingNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.RegisterDevices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerRegisterdevicesModel.RegisterDevicesHeaders,
    body: 'RegisterDevicesRequest',
    response: { 200: t.Void(), 480: 'ResourceLimitExceeded' },
    detail: { tags: [], description: 'Register devices.', operationId: 'RegisterDevices' },
  })
