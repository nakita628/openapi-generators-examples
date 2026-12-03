import { Hono } from 'hono'
import { postDisconnectFromServiceHandler } from '../routes'

export const disconnectFromServiceHandler = new Hono().post(
  '/DisconnectFromService',
  postDisconnectFromServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
