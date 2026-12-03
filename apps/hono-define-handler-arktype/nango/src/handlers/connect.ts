import { Hono } from 'hono'
import {
  postConnectSessionsHandler,
  postConnectSessionsReconnectHandler,
  getConnectSessionHandler,
  deleteConnectSessionHandler,
} from '../routes'

export const connectHandler = new Hono()
  .post(
    '/connect/sessions',
    postConnectSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connect/sessions/reconnect',
    postConnectSessionsReconnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connect/session',
    getConnectSessionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connect/session',
    deleteConnectSessionHandler(async (c) => { throw new Error('Not implemented') }),
  )
