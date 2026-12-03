import { Hono } from 'hono'
import { postYourPullURIRequestAPIPathHandler } from '../routes'

export const yourPullUriRequestApiPathHandler = new Hono().post(
  '/Your Pull URI Request API Path',
  postYourPullURIRequestAPIPathHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
