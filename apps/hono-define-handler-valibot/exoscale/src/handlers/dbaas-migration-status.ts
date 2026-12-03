import { Hono } from 'hono'
import { getDbaasMigrationStatusNameHandler } from '../routes'

export const dbaasMigrationStatusHandler = new Hono().get(
  '/dbaas-migration-status/:name',
  getDbaasMigrationStatusNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
