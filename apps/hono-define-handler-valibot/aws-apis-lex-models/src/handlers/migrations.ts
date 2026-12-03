import { Hono } from 'hono'
import {
  getMigrationsMigrationIdHandler,
  getMigrationsHandler,
  postMigrationsHandler,
} from '../routes'

export const migrationsHandler = new Hono()
  .get(
    '/migrations/:migrationId',
    getMigrationsMigrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/migrations',
    getMigrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/migrations',
    postMigrationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
