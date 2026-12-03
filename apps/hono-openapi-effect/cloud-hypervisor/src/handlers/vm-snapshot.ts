import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { VmSnapshotConfigSchema } from '../components'

export const vmSnapshotHandler = new Hono().put(
  '/vm.snapshot',
  describeRoute({
    summary: 'Returns a VM snapshot.',
    responses: {
      '204': { description: 'The VM instance was successfully snapshotted.' },
      '404': { description: 'The VM instance could not be snapshotted because it is not created.' },
      '405': { description: 'The VM instance could not be snapshotted because it is not booted.' },
      '409': { description: 'The operation conflicts with the current state of the VM.' },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(VmSnapshotConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
