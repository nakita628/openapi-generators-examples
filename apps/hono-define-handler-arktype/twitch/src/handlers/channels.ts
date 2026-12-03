import { Hono } from 'hono'
import {
  postChannelsCommercialHandler,
  getChannelsAdsHandler,
  postChannelsAdsScheduleSnoozeHandler,
  getChannelsHandler,
  patchChannelsHandler,
  getChannelsEditorsHandler,
  getChannelsFollowedHandler,
  getChannelsFollowersHandler,
  getChannelsVipsHandler,
  postChannelsVipsHandler,
  deleteChannelsVipsHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .post(
    '/channels/commercial',
    postChannelsCommercialHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/ads',
    getChannelsAdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/ads/schedule/snooze',
    postChannelsAdsScheduleSnoozeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels',
    getChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channels',
    patchChannelsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/editors',
    getChannelsEditorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/followed',
    getChannelsFollowedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/followers',
    getChannelsFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/vips',
    getChannelsVipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/vips',
    postChannelsVipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/vips',
    deleteChannelsVipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
