import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReceiveMigrationDataSchema } from '../components'

export const vmReceiveMigrationHandler = new Hono().put(
  '/vm.receive-migration',
  sValidator('json', ReceiveMigrationDataSchema),
  (c) => { throw new Error('Not implemented') },
)
