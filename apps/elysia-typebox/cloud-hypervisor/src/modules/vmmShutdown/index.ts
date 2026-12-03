import { Elysia, t } from 'elysia'
import { VmmShutdownModel } from './model'

export const vmmShutdown = new Elysia().put('/vmm.shutdown', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Shuts the cloud-hypervisor VMM.', operationId: 'shutdownVMM' },
})
