import { Hono } from 'hono'
import {
  getFireteamClanGroupIdActiveCountIndexHandler,
  getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexHandler,
  getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexHandler,
  getFireteamClanGroupIdSummaryFireteamIdIndexHandler,
  getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexHandler,
} from '../routes'

export const fireteamHandler = new Hono()
  .get(
    '/Fireteam/Clan/:groupId/ActiveCount/',
    getFireteamClanGroupIdActiveCountIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Fireteam/Clan/:groupId/Available/:platform/:activityType/:dateRange/:slotFilter/:publicOnly/:page/',
    getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPageIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Fireteam/Clan/:groupId/My/:platform/:includeClosed/:page/',
    getFireteamClanGroupIdMyPlatformIncludeClosedPageIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Fireteam/Clan/:groupId/Summary/:fireteamId/',
    getFireteamClanGroupIdSummaryFireteamIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Fireteam/Search/Available/:platform/:activityType/:dateRange/:slotFilter/:page/',
    getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPageIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
