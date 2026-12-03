import { Hono } from 'hono'
import { postChannelsStopHandler } from '../routes'

export const channelsHandler = new Hono().post(
  '/channels/stop',
  postChannelsStopHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
