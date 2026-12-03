import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { VmCountersSchema } from '../components'

export const vmCountersHandler = new Hono().get(
  '/vm.counters',
  describeRoute({
    summary: 'Get counters from the VM',
    responses: {
      '200': {
        description: 'The VM counters',
        content: { 'application/json': { schema: resolver(VmCountersSchema) } },
      },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
