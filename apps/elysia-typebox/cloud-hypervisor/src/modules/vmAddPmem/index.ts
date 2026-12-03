import { Elysia, t } from 'elysia'
import { IommuTypeSchema, PciDeviceInfoSchema, PmemConfigSchema } from '../../components/schemas'
import { VmAddPmemModel } from './model'

export const vmAddPmem = new Elysia()
  .model({
    IommuType: IommuTypeSchema,
    PciDeviceInfo: PciDeviceInfoSchema,
    PmemConfig: PmemConfigSchema,
  })
  .put('/vm.add-pmem', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PmemConfig',
    response: {
      200: 'PciDeviceInfo',
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: { tags: [], summary: 'Add a new pmem device to the VM', operationId: 'putVm.addPmem' },
  })
