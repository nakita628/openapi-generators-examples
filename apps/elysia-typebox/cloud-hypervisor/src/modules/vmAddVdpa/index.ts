import { Elysia, t } from 'elysia'
import { IommuTypeSchema, PciDeviceInfoSchema, VdpaConfigSchema } from '../../components/schemas'
import { VmAddVdpaModel } from './model'

export const vmAddVdpa = new Elysia()
  .model({
    IommuType: IommuTypeSchema,
    PciDeviceInfo: PciDeviceInfoSchema,
    VdpaConfig: VdpaConfigSchema,
  })
  .put('/vm.add-vdpa', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VdpaConfig',
    response: {
      200: 'PciDeviceInfo',
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: { tags: [], summary: 'Add a new vDPA device to the VM', operationId: 'putVm.addVdpa' },
  })
