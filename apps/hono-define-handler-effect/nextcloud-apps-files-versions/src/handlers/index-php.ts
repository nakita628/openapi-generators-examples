import { Hono } from 'hono'
import { getIndexPhpAppsFilesVersionsPreviewHandler } from '../routes'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_versions/preview',
  getIndexPhpAppsFilesVersionsPreviewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
