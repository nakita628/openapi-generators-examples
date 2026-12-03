import { Hono } from 'hono'
import { getDrivesHandler } from '../routes'

export const drivesHandler = new Hono().get(
  '/drives',
  getDrivesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
