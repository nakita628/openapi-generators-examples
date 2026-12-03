import { Hono } from 'hono'
import { postListStreamSessionsHandler } from '../routes'

export const listStreamSessionsHandler = new Hono().post(
  '/ListStreamSessions',
  postListStreamSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
