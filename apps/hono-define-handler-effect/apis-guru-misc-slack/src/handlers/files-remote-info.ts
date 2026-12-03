import { Hono } from 'hono'
import { getFilesRemoteInfoHandler } from '../routes'

export const filesRemoteInfoHandler = new Hono().get(
  '/files.remote.info',
  getFilesRemoteInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
