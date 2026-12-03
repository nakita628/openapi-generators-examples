import { Hono } from 'hono'
import { postNetworkUnblockHandler } from '../routes'

export const networkUnblockHandler = new Hono().post(
  '/network-unblock',
  postNetworkUnblockHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
