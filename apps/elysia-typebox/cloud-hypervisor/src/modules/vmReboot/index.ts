import { Elysia, t } from 'elysia'
import { VmRebootModel } from './model'

export const vmReboot = new Elysia().put('/vm.reboot', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 404: t.Void(), 405: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Reboot the VM instance.', operationId: 'rebootVM' },
})
