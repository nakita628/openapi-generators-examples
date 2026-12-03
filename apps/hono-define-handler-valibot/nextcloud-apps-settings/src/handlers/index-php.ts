import { Hono } from 'hono'
import { getIndexPhpSettingsAdminLogDownloadHandler } from '../routes'

export const indexPhpHandler = new Hono().get(
  '/index.php/settings/admin/log/download',
  getIndexPhpSettingsAdminLogDownloadHandler(async (c) => { throw new Error('Not implemented') }),
)
