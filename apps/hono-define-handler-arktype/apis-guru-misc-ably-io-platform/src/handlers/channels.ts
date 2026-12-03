import { Hono } from 'hono'
import {
  getChannelsHandler,
  getChannelsChannelIdHandler,
  getChannelsChannelIdMessagesHandler,
  postChannelsChannelIdMessagesHandler,
  getChannelsChannelIdPresenceHandler,
  getChannelsChannelIdPresenceHistoryHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    getChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id',
    getChannelsChannelIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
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
