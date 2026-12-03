import { Hono } from 'hono'
import { getVmmPingHandler } from '../routes'

export const vmmPingHandler = new Hono().get(
  '/vmm.ping',
  getVmmPingHandler(async (c) => { throw new Error('Not implemented') }),
)
