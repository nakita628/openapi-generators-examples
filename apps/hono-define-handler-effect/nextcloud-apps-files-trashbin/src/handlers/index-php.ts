import { Hono } from 'hono'
import { getIndexPhpAppsFilesTrashbinPreviewHandler } from '../routes'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_trashbin/preview',
  getIndexPhpAppsFilesTrashbinPreviewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
