import { Hono } from 'hono'
import {
  getChannelsHandler,
  getChannelsFeaturesHandler,
  getChannelsItemsLatestHandler,
  getChannelsChannelIdFeaturesHandler,
  getChannelsChannelIdItemsHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .get(
    '/Channels',
    getChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Channels/Features',
    getChannelsFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Channels/Items/Latest',
    getChannelsItemsLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Channels/:channelId/Features',
    getChannelsChannelIdFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Channels/:channelId/Items',
    getChannelsChannelIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
