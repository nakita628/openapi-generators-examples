import { Hono } from 'hono'
import { getMinmaxindexHandler } from '../routes'

export const minmaxindexHandler = new Hono().get(
  '/minmaxindex',
  getMinmaxindexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
