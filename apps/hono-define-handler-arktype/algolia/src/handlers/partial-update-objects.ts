import { Hono } from 'hono'
import { postPartialUpdateObjectsHandler } from '../routes'

export const partialUpdateObjectsHandler = new Hono().post(
  '/partialUpdateObjects',
  postPartialUpdateObjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
