import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RestoreConfigSchema } from '../components'

export const vmRestoreHandler = new Hono().put(
  '/vm.restore',
  describeRoute({
    summary: 'Restore a VM from a snapshot.',
    responses: {
      '204': { description: 'The VM instance was successfully restored.' },
      '400': {
        description: 'The VM could not be restored because the restore configuration is not valid.',
      },
      '404': {
        description: 'The VM instance could not be restored because it is already created.',
      },
      '409': {
        description:
          'The VM could not be restored because a device with the same identifier or path already exists, or because the operation conflicts with the current state of the VM.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(RestoreConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
