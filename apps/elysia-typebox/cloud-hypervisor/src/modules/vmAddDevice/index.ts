import { Elysia, t } from 'elysia'
import { DeviceConfigSchema, IommuTypeSchema, PciDeviceInfoSchema } from '../../components/schemas'
import { VmAddDeviceModel } from './model'

export const vmAddDevice = new Elysia()
  .model({
    DeviceConfig: DeviceConfigSchema,
    IommuType: IommuTypeSchema,
    PciDeviceInfo: PciDeviceInfoSchema,
  })
  .put('/vm.add-device', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceConfig',
    response: { 200: 'PciDeviceInfo', 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: [], summary: 'Add a new device to the VM', operationId: 'putVm.addDevice' },
  })
