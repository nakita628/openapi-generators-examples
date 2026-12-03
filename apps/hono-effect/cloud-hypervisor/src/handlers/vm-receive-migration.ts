import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReceiveMigrationDataSchema } from '../components'

export const vmReceiveMigrationHandler = new Hono().put(
  '/vm.receive-migration',
  sValidator('json', Schema.toStandardSchemaV1(ReceiveMigrationDataSchema)),
  (c) => { throw new Error('Not implemented') },
)
