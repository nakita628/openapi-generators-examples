import { Elysia, t } from 'elysia'
import { VmDeleteModel } from './model'

export const vmDelete = new Elysia().put('/vm.delete', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 409: t.Void() },
  detail: {
    tags: [],
    summary: 'Delete the cloud-hypervisor Virtual Machine (VM) instance.',
    operationId: 'deleteVM',
  },
})
