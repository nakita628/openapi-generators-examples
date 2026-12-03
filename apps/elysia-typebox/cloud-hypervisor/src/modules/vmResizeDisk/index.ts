import { Elysia, t } from 'elysia'
import { VmResizeDiskSchema } from '../../components/schemas'
import { VmResizeDiskModel } from './model'

export const vmResizeDisk = new Elysia()
  .model({ VmResizeDisk: VmResizeDiskSchema })
  .put('/vm.resize-disk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VmResizeDisk',
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'Resize a disk',
      description: 'Requires a booted VM.',
      operationId: 'putVm.resizeDisk',
    },
  })
