import { Hono } from 'hono'
import { getLiveBalanceHandler } from '../routes'

export const liveBalanceHandler = new Hono().get(
  '/live-balance',
  getLiveBalanceHandler(async (c) => { throw new Error('Not implemented') }),
)
