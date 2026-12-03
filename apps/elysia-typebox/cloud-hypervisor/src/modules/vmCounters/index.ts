import { Elysia, t } from 'elysia'
import { VmCountersSchema } from '../../components/schemas'
import { VmCountersModel } from './model'

export const vmCounters = new Elysia()
  .model({ VmCounters: VmCountersSchema })
  .get('/vm.counters', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VmCounters', 409: t.Void() },
    detail: { tags: [], summary: 'Get counters from the VM', operationId: 'getVm.counters' },
  })
