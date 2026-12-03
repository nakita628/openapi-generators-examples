import { Hono } from 'hono'
import { postNetworkStatusGetHandler } from '../routes'

export const networkHandler = new Hono().post(
  '/network/status/get',
  postNetworkStatusGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
