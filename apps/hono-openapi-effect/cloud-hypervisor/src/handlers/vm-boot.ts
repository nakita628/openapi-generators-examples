import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmBootHandler = new Hono().put(
  '/vm.boot',
  describeRoute({
    summary: 'Boot the previously created VM instance.',
    operationId: 'bootVM',
    responses: {
      '204': { description: 'The VM instance successfully booted.' },
      '404': { description: 'The VM instance could not boot because it is not created yet' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
