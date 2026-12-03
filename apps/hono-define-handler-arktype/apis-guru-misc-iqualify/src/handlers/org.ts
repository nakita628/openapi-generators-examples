import { Hono } from 'hono'
import { getOrgHandler } from '../routes'

export const orgHandler = new Hono().get(
  '/org',
  getOrgHandler(async (c) => { throw new Error('Not implemented') }),
)
