import { Hono } from 'hono'
import { postShortlinkHandler } from '../routes'

export const shortlinkHandler = new Hono().post(
  '/shortlink',
  postShortlinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
