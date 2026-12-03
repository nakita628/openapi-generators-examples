import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmRebootHandler = new Hono().put(
  '/vm.reboot',
  describeRoute({
    summary: 'Reboot the VM instance.',
    operationId: 'rebootVM',
    responses: {
      '204': { description: 'The VM instance successfully rebooted.' },
      '404': { description: 'The VM instance could not reboot because it is not created.' },
      '405': { description: 'The VM instance could not reboot because it is not booted.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
