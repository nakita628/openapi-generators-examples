import { Hono } from 'hono'
import { postShortenLinkHandler } from '../routes'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  postShortenLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
