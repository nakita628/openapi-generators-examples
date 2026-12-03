import { Hono } from 'hono'
import { putOcsV2PhpAppsViewerApiV1ConfigKeyHandler } from '../routes'

export const ocsHandler = new Hono().put(
  '/ocs/v2.php/apps/viewer/api/v1/config/:key',
  putOcsV2PhpAppsViewerApiV1ConfigKeyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
