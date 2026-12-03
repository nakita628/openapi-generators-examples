import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateStagingTableSchema } from '../components'

export const stagingTablesHandler = new Hono().post(
  '/staging-tables',
  sValidator('json', CreateStagingTableSchema),
  (c) => { throw new Error('Not implemented') },
)
