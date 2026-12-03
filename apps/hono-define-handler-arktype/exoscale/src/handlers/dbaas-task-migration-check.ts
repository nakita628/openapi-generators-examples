import { Hono } from 'hono'
import { postDbaasTaskMigrationCheckServiceHandler } from '../routes'

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  postDbaasTaskMigrationCheckServiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
