import { Hono } from 'hono'
import { getSiteMigrationDetailsHandler } from '../routes'

export const siteMigrationDetailsHandler = new Hono().get(
  '/site_migration_details',
  getSiteMigrationDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
