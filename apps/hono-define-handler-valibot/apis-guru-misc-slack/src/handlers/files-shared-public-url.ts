import { Hono } from 'hono'
import { postFilesSharedPublicURLHandler } from '../routes'

export const filesSharedPublicUrlHandler = new Hono().post(
  '/files.sharedPublicURL',
  postFilesSharedPublicURLHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
