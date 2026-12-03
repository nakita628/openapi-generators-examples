import { Hono } from 'hono'
import {
  getChannelsHandler,
  postChannelsHandler,
  getChannelsChannelNameHandler,
  putChannelsChannelNameHandler,
  deleteChannelsChannelNameHandler,
  getChannelsChannelNameSampleHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    getChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels',
    postChannelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelName',
    getChannelsChannelNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channelName',
    putChannelsChannelNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channelName',
    deleteChannelsChannelNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelName/sample',
    getChannelsChannelNameSampleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
