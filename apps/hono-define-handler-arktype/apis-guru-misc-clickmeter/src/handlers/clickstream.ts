import { Hono } from 'hono'
import { getClickstreamHandler } from '../routes'

export const clickstreamHandler = new Hono().get(
  '/clickstream',
  getClickstreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
