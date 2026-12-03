import { Hono } from 'hono'
import { getArchiveFilesHandler } from '../routes'

export const archiveFilesHandler = new Hono().get(
  '/archive_files',
  getArchiveFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
