import { Hono } from 'hono'
import { getFilesRemoteShareHandler } from '../routes'

export const filesRemoteShareHandler = new Hono().get(
  '/files.remote.share',
  getFilesRemoteShareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
