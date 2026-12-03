import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmShutdownHandler = new Hono().put(
  '/vm.shutdown',
  describeRoute({
    summary: 'Shut the VM instance down.',
    operationId: 'shutdownVM',
    responses: {
      '204': { description: 'The VM instance successfully shut down.' },
      '404': { description: 'The VM instance could not shut down because is not created.' },
      '405': { description: 'The VM instance could not shut down because it is not started.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
