import { Hono } from 'hono'
import { getSitesHandler } from '../routes'

export const sitesHandler = new Hono().get(
  '/sites',
  getSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
