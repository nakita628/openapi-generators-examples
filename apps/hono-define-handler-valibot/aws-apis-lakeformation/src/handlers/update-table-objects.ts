import { Hono } from 'hono'
import { postUpdateTableObjectsHandler } from '../routes'

export const updateTableObjectsHandler = new Hono().post(
  '/UpdateTableObjects',
  postUpdateTableObjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
