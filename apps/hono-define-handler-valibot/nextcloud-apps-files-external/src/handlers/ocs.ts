import { Hono } from 'hono'
import { getOcsV2PhpAppsFilesExternalApiV1MountsHandler } from '../routes'

export const ocsHandler = new Hono().get(
  '/ocs/v2.php/apps/files_external/api/v1/mounts',
  getOcsV2PhpAppsFilesExternalApiV1MountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
