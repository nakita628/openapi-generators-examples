import { Hono } from 'hono'
import { postProfileNetworkStatusGetHandler } from '../routes'

export const profileHandler = new Hono().post(
  '/profile/network_status/get',
  postProfileNetworkStatusGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
