import { Elysia, t } from 'elysia'
import { VmResizeSchema } from '../../components/schemas'
import { VmResizeModel } from './model'

export const vmResize = new Elysia()
  .model({ VmResize: VmResizeSchema })
  .put('/vm.resize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VmResize',
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void(), 429: t.Void() },
    detail: { tags: [], summary: 'Resize the VM', operationId: 'putVm.resize' },
  })
