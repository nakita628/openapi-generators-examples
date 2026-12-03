import { Hono } from 'hono'
import { getMinmaxHandler } from '../routes'

export const minmaxHandler = new Hono().get(
  '/minmax',
  getMinmaxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
