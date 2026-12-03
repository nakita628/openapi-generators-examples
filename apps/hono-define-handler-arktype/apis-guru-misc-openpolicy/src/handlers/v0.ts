import { Hono } from 'hono'
import { postV0DataPathHandler } from '../routes'

export const v0Handler = new Hono().post(
  '/v0/data/:path',
  postV0DataPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
