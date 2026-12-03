import { Hono } from 'hono'
import {
  getChannelsChannelIdMessagesHandler,
  postChannelsChannelIdMessagesHandler,
  getChannelsChannelIdPresenceHandler,
  getChannelsChannelIdPresenceHistoryHandler,
  getChannelsChannelIdHandler,
  getChannelsHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .get(
    '/channels/:channel_id/messages',
    getChannelsChannelIdMessagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channel_id/messages',
    postChannelsChannelIdMessagesHandler(async (c, { param, query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/presence',
    getChannelsChannelIdPresenceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/presence/history',
    getChannelsChannelIdPresenceHistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id',
    getChannelsChannelIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels',
    getChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
