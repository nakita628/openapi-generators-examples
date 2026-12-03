import { Hono } from 'hono'
import { getOcsV2PhpAppsProfileApiV1ResourcesUserIdHandler } from '../routes'

export const ocsHandler = new Hono().get(
  '/ocs/v2.php/apps/profile/api/v1/resources/:userId',
  getOcsV2PhpAppsProfileApiV1ResourcesUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
