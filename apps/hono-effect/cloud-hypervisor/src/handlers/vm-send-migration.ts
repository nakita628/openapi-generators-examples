import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SendMigrationDataSchema } from '../components'

export const vmSendMigrationHandler = new Hono().put(
  '/vm.send-migration',
  sValidator('json', Schema.toStandardSchemaV1(SendMigrationDataSchema)),
  (c) => { throw new Error('Not implemented') },
)
