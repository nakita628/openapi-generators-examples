import { Hono } from 'hono'
import { getMinindexHandler } from '../routes'

export const minindexHandler = new Hono().get(
  '/minindex',
  getMinindexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
