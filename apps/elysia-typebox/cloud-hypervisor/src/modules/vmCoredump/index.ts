import { Elysia, t } from 'elysia'
import { VmCoredumpDataSchema } from '../../components/schemas'
import { VmCoredumpModel } from './model'

export const vmCoredump = new Elysia()
  .model({ VmCoredumpData: VmCoredumpDataSchema })
  .put('/vm.coredump', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VmCoredumpData',
    response: { 204: t.Void(), 404: t.Void(), 405: t.Void(), 409: t.Void() },
    detail: { tags: [], summary: 'Takes a VM coredump.', operationId: 'putVm.coredump' },
  })
