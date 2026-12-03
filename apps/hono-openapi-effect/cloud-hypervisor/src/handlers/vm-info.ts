import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VmInfoSchema } from '../components'

export const vmInfoHandler = new Hono().get(
  '/vm.info',
  describeRoute({
    summary:
      'Returns general information about the cloud-hypervisor Virtual Machine (VM) instance.',
    responses: {
      '200': {
        description: 'The VM information',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VmInfoSchema)) },
        },
      },
      '404': { description: 'The VM information is not available because the VM is not created.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
