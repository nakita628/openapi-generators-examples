import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VmCountersSchema } from '../components'

export const vmCountersHandler = new Hono().get(
  '/vm.counters',
  describeRoute({
    summary: 'Get counters from the VM',
    responses: {
      '200': {
        description: 'The VM counters',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VmCountersSchema)) },
        },
      },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
