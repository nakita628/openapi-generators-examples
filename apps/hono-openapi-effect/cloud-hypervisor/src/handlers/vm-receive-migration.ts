import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ReceiveMigrationDataSchema } from '../components'

export const vmReceiveMigrationHandler = new Hono().put(
  '/vm.receive-migration',
  describeRoute({
    summary: 'Receive a VM migration from URL',
    responses: {
      '204': { description: 'The VM migration was successfully received.' },
      '409': { description: 'The operation conflicts with the current state of the VMM.' },
      '500': { description: 'The VM migration could not be received.' },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ReceiveMigrationDataSchema)),
  (c) => { throw new Error('Not implemented') },
)
