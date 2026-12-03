import { Elysia, t } from 'elysia'
import { VmNmiModel } from './model'

export const vmNmi = new Elysia().put('/vm.nmi', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Inject an NMI.', operationId: 'putVm.nmi' },
})
