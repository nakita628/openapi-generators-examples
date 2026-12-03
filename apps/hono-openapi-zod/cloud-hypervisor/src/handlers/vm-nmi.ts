import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmNmiHandler = new Hono().put(
  '/vm.nmi',
  describeRoute({
    summary: 'Inject an NMI.',
    responses: {
      '204': { description: 'The NMI successfully injected.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
