import { Hono } from 'hono'
import { postFilesRemoteAddHandler } from '../routes'

export const filesRemoteAddHandler = new Hono().post(
  '/files.remote.add',
  postFilesRemoteAddHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
