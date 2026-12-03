import { Hono } from 'hono'
import { getHtPhasorHandler } from '../routes'

export const htPhasorHandler = new Hono().get(
  '/ht_phasor',
  getHtPhasorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
