import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateStagingTableSchema } from '../components'

export const stagingTablesHandler = new Hono().post(
  '/staging-tables',
  sValidator('json', Schema.toStandardSchemaV1(CreateStagingTableSchema)),
  (c) => { throw new Error('Not implemented') },
)
