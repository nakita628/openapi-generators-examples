import { Hono } from 'hono'
import { postFilesRevokePublicURLHandler } from '../routes'

export const filesRevokePublicUrlHandler = new Hono().post(
  '/files.revokePublicURL',
  postFilesRevokePublicURLHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
