import { Hono } from 'hono'
import { getConfigurationsIndexHandler } from '../routes'

export const configurationsHandler = new Hono().get(
  '/configurations/',
  getConfigurationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
