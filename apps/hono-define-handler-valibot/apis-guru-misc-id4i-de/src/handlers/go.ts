import { Hono } from 'hono'
import { getGoGuidHandler } from '../routes'

export const goHandler = new Hono().get(
  '/go/:guid',
  getGoGuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
