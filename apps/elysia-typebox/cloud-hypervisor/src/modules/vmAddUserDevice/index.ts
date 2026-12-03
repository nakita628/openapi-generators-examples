import { Elysia, t } from 'elysia'
import { PciDeviceInfoSchema, VmAddUserDeviceSchema } from '../../components/schemas'
import { VmAddUserDeviceModel } from './model'

export const vmAddUserDevice = new Elysia()
  .model({ PciDeviceInfo: PciDeviceInfoSchema, VmAddUserDevice: VmAddUserDeviceSchema })
  .put('/vm.add-user-device', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VmAddUserDevice',
    response: { 200: 'PciDeviceInfo', 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: [],
      summary: 'Add a new userspace device to the VM',
      operationId: 'putVm.addUserDevice',
    },
  })
