import { Hono } from 'hono'
import { postDeleteObjectsHandler } from '../routes'

export const deleteObjectsHandler = new Hono().post(
  '/deleteObjects',
  postDeleteObjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
