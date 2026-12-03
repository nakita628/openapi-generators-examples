import { Elysia, t } from 'elysia'
import { VmRemoveDeviceSchema } from '../../components/schemas'
import { VmRemoveDeviceModel } from './model'

export const vmRemoveDevice = new Elysia()
  .model({ VmRemoveDevice: VmRemoveDeviceSchema })
  .put('/vm.remove-device', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VmRemoveDevice',
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: [], summary: 'Remove a device from the VM', operationId: 'putVm.removeDevice' },
  })
