import { Hono } from 'hono'
import { getSipTrunkNumbersHandler } from '../routes'

export const sipTrunkHandler = new Hono().get(
  '/sip_trunk/numbers',
  getSipTrunkNumbersHandler(async (c) => { throw new Error('Not implemented') }),
)
