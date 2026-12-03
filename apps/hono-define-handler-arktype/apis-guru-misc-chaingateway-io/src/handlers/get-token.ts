import { Hono } from 'hono'
import { postGetTokenHandler } from '../routes'

export const getTokenHandler = new Hono().post(
  '/getToken',
  postGetTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
