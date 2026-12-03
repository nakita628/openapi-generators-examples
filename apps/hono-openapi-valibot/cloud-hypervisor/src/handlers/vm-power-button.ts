import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmPowerButtonHandler = new Hono().put(
  '/vm.power-button',
  describeRoute({
    summary: 'Trigger a power button in the VM',
    operationId: 'power-buttonVM',
    responses: {
      '204': { description: 'Power button successfully triggered in the VM' },
      '404': { description: 'The button could not be triggered because it is not created yet' },
      '405': { description: 'The button could not be triggered because it is not booted.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
