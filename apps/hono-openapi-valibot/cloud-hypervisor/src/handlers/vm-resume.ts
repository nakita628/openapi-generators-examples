import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmResumeHandler = new Hono().put(
  '/vm.resume',
  describeRoute({
    summary: 'Resume a previously paused VM instance.',
    operationId: 'resumeVM',
    responses: {
      '204': { description: 'The VM instance successfully resumed.' },
      '404': { description: 'The VM instance could not resume because it is not booted yet' },
      '405': { description: 'The VM instance could not resume because it is not paused.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
