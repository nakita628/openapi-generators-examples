import { Hono } from 'hono'
import {
  getChannelsHandler,
  getChannelsChannelBroadcastsHandler,
  getChannelsChannelHighlightsHandler,
  getChannelsChannelProgrammesHandler,
  getChannelsChannelScheduleDateHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    getChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel/broadcasts',
    getChannelsChannelBroadcastsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel/highlights',
    getChannelsChannelHighlightsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel/programmes',
    getChannelsChannelProgrammesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel/schedule/:date',
    getChannelsChannelScheduleDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
