import { Hono } from 'hono'
import { getServicepacksHandler } from '../routes'

export const servicepacksHandler = new Hono().get(
  '/servicepacks',
  getServicepacksHandler(async (c) => { throw new Error('Not implemented') }),
)
