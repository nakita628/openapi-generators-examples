import { Hono } from 'hono'
import { getConfigurationsHandler } from '../routes'

export const configurationsHandler = new Hono().get(
  '/configurations',
  getConfigurationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
