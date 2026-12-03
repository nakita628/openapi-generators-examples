import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SendMigrationDataSchema } from '../components'

export const vmSendMigrationHandler = new Hono().put(
  '/vm.send-migration',
  sValidator('json', SendMigrationDataSchema),
  (c) => { throw new Error('Not implemented') },
)
