import { Hono } from 'hono'
import { postFilesRemoteUpdateHandler } from '../routes'

export const filesRemoteUpdateHandler = new Hono().post(
  '/files.remote.update',
  postFilesRemoteUpdateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
