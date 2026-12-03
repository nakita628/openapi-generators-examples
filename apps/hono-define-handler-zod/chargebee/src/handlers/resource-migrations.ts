import { Hono } from 'hono'
import { getResourceMigrationsRetrieveLatestHandler } from '../routes'

export const resourceMigrationsHandler = new Hono().get(
  '/resource_migrations/retrieve_latest',
  getResourceMigrationsRetrieveLatestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
