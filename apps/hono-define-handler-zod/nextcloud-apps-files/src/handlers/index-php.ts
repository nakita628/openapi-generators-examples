import { Hono } from 'hono'
import { getIndexPhpAppsFilesApiV1ThumbnailXYFileHandler } from '../routes'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files/api/v1/thumbnail/:x/:y/:file',
  getIndexPhpAppsFilesApiV1ThumbnailXYFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
