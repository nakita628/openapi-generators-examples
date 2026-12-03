import { Hono } from 'hono'
import { postMediaResourceNameHandler } from '../routes'

export const mediaHandler = new Hono().post(
  '/media/:resourceName',
  postMediaResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
