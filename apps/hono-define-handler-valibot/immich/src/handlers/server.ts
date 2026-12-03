import { Hono } from 'hono'
import {
  getServerAboutHandler,
  getServerApkLinksHandler,
  getServerConfigHandler,
  getServerFeaturesHandler,
  getServerLicenseHandler,
  putServerLicenseHandler,
  deleteServerLicenseHandler,
  getServerMediaTypesHandler,
  getServerPingHandler,
  getServerStatisticsHandler,
  getServerStorageHandler,
  getServerVersionHandler,
  getServerVersionCheckHandler,
  getServerVersionHistoryHandler,
} from '../routes'

export const serverHandler = new Hono()
  .get(
    '/server/about',
    getServerAboutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/apk-links',
    getServerApkLinksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/config',
    getServerConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/features',
    getServerFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/license',
    getServerLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/server/license',
    putServerLicenseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/server/license',
    deleteServerLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/media-types',
    getServerMediaTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/ping',
    getServerPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/statistics',
    getServerStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/storage',
    getServerStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/version',
    getServerVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/version-check',
    getServerVersionCheckHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/server/version-history',
    getServerVersionHistoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
