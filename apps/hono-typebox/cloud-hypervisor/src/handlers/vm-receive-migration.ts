import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ReceiveMigrationDataSchema } from '../components'

export const vmReceiveMigrationHandler = new Hono().put(
  '/vm.receive-migration',
  tbValidator('json', ReceiveMigrationDataSchema),
  (c) => { throw new Error('Not implemented') },
)
