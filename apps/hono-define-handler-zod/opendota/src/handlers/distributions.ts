import { Hono } from 'hono'
import { getDistributionsHandler } from '../routes'

export const distributionsHandler = new Hono().get(
  '/distributions',
  getDistributionsHandler(async (c) => { throw new Error('Not implemented') }),
)
