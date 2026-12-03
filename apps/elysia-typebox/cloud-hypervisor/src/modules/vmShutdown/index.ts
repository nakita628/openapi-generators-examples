import { Elysia, t } from 'elysia'
import { VmShutdownModel } from './model'

export const vmShutdown = new Elysia().put('/vm.shutdown', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 404: t.Void(), 405: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Shut the VM instance down.', operationId: 'shutdownVM' },
})
