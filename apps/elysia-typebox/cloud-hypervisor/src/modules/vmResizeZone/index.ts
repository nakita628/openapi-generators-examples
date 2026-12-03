import { Elysia, t } from 'elysia'
import { VmResizeZoneSchema } from '../../components/schemas'
import { VmResizeZoneModel } from './model'

export const vmResizeZone = new Elysia()
  .model({ VmResizeZone: VmResizeZoneSchema })
  .put('/vm.resize-zone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VmResizeZone',
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: { tags: [], summary: 'Resize a memory zone', operationId: 'putVm.resizeZone' },
  })
