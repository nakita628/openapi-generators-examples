import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DbaasServiceNameSchema } from '../components'

export const dbaasMigrationStatusHandler = new Hono().get(
  '/dbaas-migration-status/:name',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
  (c) => { throw new Error('Not implemented') },
)
