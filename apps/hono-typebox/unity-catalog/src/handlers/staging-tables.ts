import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateStagingTableSchema } from '../components'

export const stagingTablesHandler = new Hono().post(
  '/staging-tables',
  tbValidator('json', CreateStagingTableSchema),
  (c) => { throw new Error('Not implemented') },
)
