import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SendMigrationDataSchema } from '../components'

export const vmSendMigrationHandler = new Hono().put(
  '/vm.send-migration',
  tbValidator('json', SendMigrationDataSchema),
  (c) => { throw new Error('Not implemented') },
)
