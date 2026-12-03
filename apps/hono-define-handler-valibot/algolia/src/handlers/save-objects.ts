import { Hono } from 'hono'
import { getSaveObjectsHandler } from '../routes'

export const saveObjectsHandler = new Hono().get(
  '/saveObjects',
  getSaveObjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
