import { Hono } from 'hono'
import { getChannelsScopeAppInstanceUserModeratedChannelsHandler } from '../routes'

export const channelsScopeAppInstanceUserModeratedChannelsHandler = new Hono().get(
  '/channels#scope=app-instance-user-moderated-channels',
  getChannelsScopeAppInstanceUserModeratedChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
