import { Hono } from 'hono'
import { putFilesFilenameHandler } from '../routes'

export const filesHandler = new Hono().put(
  '/files/:filename',
  putFilesFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
