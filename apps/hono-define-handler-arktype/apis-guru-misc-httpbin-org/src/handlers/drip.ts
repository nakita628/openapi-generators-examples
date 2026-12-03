import { Hono } from 'hono'
import { getDripHandler } from '../routes'

export const dripHandler = new Hono().get(
  '/drip',
  getDripHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
