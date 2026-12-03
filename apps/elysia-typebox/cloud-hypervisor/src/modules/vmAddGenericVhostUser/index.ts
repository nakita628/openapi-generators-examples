import { Elysia, t } from 'elysia'
import { GenericVhostUserConfigSchema, PciDeviceInfoSchema } from '../../components/schemas'
import { VmAddGenericVhostUserModel } from './model'

export const vmAddGenericVhostUser = new Elysia()
  .model({
    GenericVhostUserConfig: GenericVhostUserConfigSchema,
    PciDeviceInfo: PciDeviceInfoSchema,
  })
  .put('/vm.add-generic-vhost-user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenericVhostUserConfig',
    response: {
      200: 'PciDeviceInfo',
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Add a new generic vhost-user device to the VM',
      operationId: 'putVm.addGenericVhostUser',
    },
  })
