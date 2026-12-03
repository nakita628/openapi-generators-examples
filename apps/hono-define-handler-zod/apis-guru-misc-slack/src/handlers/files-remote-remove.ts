import { Hono } from 'hono'
import { postFilesRemoteRemoveHandler } from '../routes'

export const filesRemoteRemoveHandler = new Hono().post(
  '/files.remote.remove',
  postFilesRemoteRemoveHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
