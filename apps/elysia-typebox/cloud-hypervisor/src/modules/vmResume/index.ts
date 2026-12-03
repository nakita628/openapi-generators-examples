import { Elysia, t } from 'elysia'
import { VmResumeModel } from './model'

export const vmResume = new Elysia().put('/vm.resume', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 404: t.Void(), 405: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Resume a previously paused VM instance.', operationId: 'resumeVM' },
})
