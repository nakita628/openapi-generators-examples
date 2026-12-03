import { Hono } from 'hono'
import { getMdsCarHandler } from '../routes'

export const mdsHandler = new Hono().get(
  '/mds/car',
  getMdsCarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
