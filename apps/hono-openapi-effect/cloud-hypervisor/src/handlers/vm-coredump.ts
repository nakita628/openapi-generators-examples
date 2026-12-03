import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { VmCoredumpDataSchema } from '../components'

export const vmCoredumpHandler = new Hono().put(
  '/vm.coredump',
  describeRoute({
    summary: 'Takes a VM coredump.',
    responses: {
      '204': { description: 'The VM instance was successfully coredumped.' },
      '404': { description: 'The VM instance could not be coredumped because it is not created.' },
      '405': { description: 'The VM instance could not be coredumped because it is not booted.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(VmCoredumpDataSchema)),
  (c) => { throw new Error('Not implemented') },
)
