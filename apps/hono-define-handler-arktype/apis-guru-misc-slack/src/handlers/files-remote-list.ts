import { Hono } from 'hono'
import { getFilesRemoteListHandler } from '../routes'

export const filesRemoteListHandler = new Hono().get(
  '/files.remote.list',
  getFilesRemoteListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
