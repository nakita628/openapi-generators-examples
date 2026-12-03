import { Hono } from 'hono'
import { getChannelsAppInstanceArnHandler } from '../routes'

export const channelsAppInstanceArnHandler = new Hono().get(
  '/channels#app-instance-arn',
  getChannelsAppInstanceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
