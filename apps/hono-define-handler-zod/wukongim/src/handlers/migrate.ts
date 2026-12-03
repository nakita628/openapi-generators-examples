import { Hono } from 'hono'
import { getMigrateResultHandler } from '../routes'

export const migrateHandler = new Hono().get(
  '/migrate/result',
  getMigrateResultHandler(async (c) => { throw new Error('Not implemented') }),
)
