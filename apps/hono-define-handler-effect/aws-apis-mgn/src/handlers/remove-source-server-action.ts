import { Hono } from 'hono'
import { postRemoveSourceServerActionHandler } from '../routes'

export const removeSourceServerActionHandler = new Hono().post(
  '/RemoveSourceServerAction',
  postRemoveSourceServerActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
