import { Elysia, t } from 'elysia'
import { IommuTypeSchema, PciDeviceInfoSchema, VsockConfigSchema } from '../../components/schemas'
import { VmAddVsockModel } from './model'

export const vmAddVsock = new Elysia()
  .model({
    IommuType: IommuTypeSchema,
    PciDeviceInfo: PciDeviceInfoSchema,
    VsockConfig: VsockConfigSchema,
  })
  .put('/vm.add-vsock', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VsockConfig',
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
      summary: 'Add a new vsock device to the VM',
      operationId: 'putVm.addVsock',
    },
  })
