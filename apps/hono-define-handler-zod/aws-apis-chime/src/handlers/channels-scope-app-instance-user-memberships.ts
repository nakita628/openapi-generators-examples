import { Hono } from 'hono'
import { getChannelsScopeAppInstanceUserMembershipsHandler } from '../routes'

export const channelsScopeAppInstanceUserMembershipsHandler = new Hono().get(
  '/channels#scope=app-instance-user-memberships',
  getChannelsScopeAppInstanceUserMembershipsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
