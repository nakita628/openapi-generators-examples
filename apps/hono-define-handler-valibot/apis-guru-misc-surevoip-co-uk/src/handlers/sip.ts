import { Hono } from 'hono'
import { getSipHandler } from '../routes'

export const sipHandler = new Hono().get(
  '/sip',
  getSipHandler(async (c) => { throw new Error('Not implemented') }),
)
