import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmmShutdownHandler = new Hono().put(
  '/vmm.shutdown',
  describeRoute({
    summary: 'Shuts the cloud-hypervisor VMM.',
    operationId: 'shutdownVMM',
    responses: {
      '204': { description: 'The VMM successfully shutdown.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
