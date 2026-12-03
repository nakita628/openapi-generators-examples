import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { VmConfigSchema } from '../components'

export const vmCreateHandler = new Hono().put(
  '/vm.create',
  describeRoute({
    summary:
      'Create the cloud-hypervisor Virtual Machine (VM) instance. The instance is not booted, only created.',
    operationId: 'createVM',
    responses: {
      '204': { description: 'The VM instance was successfully created.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(VmConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
