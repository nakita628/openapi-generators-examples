import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmPauseHandler = new Hono().put(
  '/vm.pause',
  describeRoute({
    summary: 'Pause a previously booted VM instance.',
    operationId: 'pauseVM',
    responses: {
      '204': { description: 'The VM instance successfully paused.' },
      '404': { description: 'The VM instance could not pause because it is not created yet' },
      '405': { description: 'The VM instance could not pause because it is not booted.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
