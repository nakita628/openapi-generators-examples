import { Hono } from 'hono'
import { getDelegationsHandler } from '../routes'

export const delegationsHandler = new Hono().get(
  '/delegations',
  getDelegationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
