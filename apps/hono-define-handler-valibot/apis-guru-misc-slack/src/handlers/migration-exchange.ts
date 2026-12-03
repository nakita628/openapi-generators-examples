import { Hono } from 'hono'
import { getMigrationExchangeHandler } from '../routes'

export const migrationExchangeHandler = new Hono().get(
  '/migration.exchange',
  getMigrationExchangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
