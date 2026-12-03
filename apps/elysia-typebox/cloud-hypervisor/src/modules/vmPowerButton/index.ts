import { Elysia, t } from 'elysia'
import { VmPowerButtonModel } from './model'

export const vmPowerButton = new Elysia().put('/vm.power-button', () => { throw new Error('Not implemented') }, {
  response: { 204: t.Void(), 404: t.Void(), 405: t.Void(), 409: t.Void() },
  detail: { tags: [], summary: 'Trigger a power button in the VM', operationId: 'power-buttonVM' },
})
