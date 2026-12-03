import { Hono } from 'hono'
import { getRemoteInfoHandler } from '../routes'

export const remoteHandler = new Hono().get(
  '/_remote/info',
  getRemoteInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
