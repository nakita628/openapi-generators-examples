import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmDeleteHandler = new Hono().put(
  '/vm.delete',
  describeRoute({
    summary: 'Delete the cloud-hypervisor Virtual Machine (VM) instance.',
    operationId: 'deleteVM',
    responses: {
      '204': { description: 'The VM instance was successfully deleted.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
