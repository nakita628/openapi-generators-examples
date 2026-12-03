import { Hono } from 'hono'
import {
  getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionHandler,
  getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/applist/:newVersion',
    getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/changelog/:appId',
    getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
