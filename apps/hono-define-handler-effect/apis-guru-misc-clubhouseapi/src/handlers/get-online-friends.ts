import { Hono } from 'hono'
import { postGetOnlineFriendsHandler } from '../routes'

export const getOnlineFriendsHandler = new Hono().post(
  '/get_online_friends',
  postGetOnlineFriendsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
