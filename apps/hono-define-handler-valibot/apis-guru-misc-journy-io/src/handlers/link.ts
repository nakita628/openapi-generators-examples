import { Hono } from 'hono'
import { postLinkHandler } from '../routes'

export const linkHandler = new Hono().post(
  '/link',
  postLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
