import { Hono } from 'hono'
import { getDecisionsHandler } from '../routes'

export const decisionsHandler = new Hono().get(
  '/decisions',
  getDecisionsHandler(async (c) => { throw new Error('Not implemented') }),
)
