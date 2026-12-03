import { Hono } from 'hono'
import { postListFailedIPNsHandler } from '../routes'

export const listFailedIpNsHandler = new Hono().post(
  '/listFailedIPNs',
  postListFailedIPNsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
