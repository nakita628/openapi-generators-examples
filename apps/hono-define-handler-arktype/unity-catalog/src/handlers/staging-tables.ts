import { Hono } from 'hono'
import { postStagingTablesHandler } from '../routes'

export const stagingTablesHandler = new Hono().post(
  '/staging-tables',
  postStagingTablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
