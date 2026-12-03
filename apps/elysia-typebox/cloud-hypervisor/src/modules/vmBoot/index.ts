import { Elysia, t } from 'elysia'
import { VmBootModel } from './model'

export const vmBoot = new Elysia().put('/vm.boot', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 404: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Boot the previously created VM instance.', operationId: 'bootVM' },
})
