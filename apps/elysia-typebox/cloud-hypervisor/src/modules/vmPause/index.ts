import { Elysia, t } from 'elysia'
import { VmPauseModel } from './model'

export const vmPause = new Elysia().put('/vm.pause', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 404: t.Void(), 405: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Pause a previously booted VM instance.', operationId: 'pauseVM' },
})
