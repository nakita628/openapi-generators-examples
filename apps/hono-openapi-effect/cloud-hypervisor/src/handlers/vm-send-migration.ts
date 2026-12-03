import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SendMigrationDataSchema } from '../components'

export const vmSendMigrationHandler = new Hono().put(
  '/vm.send-migration',
  describeRoute({
    summary: 'Send a VM migration to URL',
    responses: {
      '204': {
        description: 'The VM migration was started. The result is reported through events.',
      },
      '409': { description: 'The operation conflicts with the current state of the VMM.' },
      '500': { description: 'The VM migration could not be started.' },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(SendMigrationDataSchema)),
  (c) => { throw new Error('Not implemented') },
)
