import { Elysia, t } from 'elysia'
import { FsConfigSchema, PciDeviceInfoSchema } from '../../components/schemas'
import { VmAddFsModel } from './model'

export const vmAddFs = new Elysia()
  .model({ FsConfig: FsConfigSchema, PciDeviceInfo: PciDeviceInfoSchema })
  .put('/vm.add-fs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FsConfig',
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
      summary: 'Add a new virtio-fs device to the VM',
      operationId: 'putVm.addFs',
    },
  })
