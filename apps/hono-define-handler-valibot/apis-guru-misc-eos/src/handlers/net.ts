import { Hono } from 'hono'
import {
  postNetConnectHandler,
  postNetConnectionsHandler,
  postNetDisconnectHandler,
  postNetStatusHandler,
} from '../routes'

export const netHandler = new Hono()
  .post(
    '/net/connect',
    postNetConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/net/connections',
    postNetConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/net/disconnect',
    postNetDisconnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/net/status',
    postNetStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
