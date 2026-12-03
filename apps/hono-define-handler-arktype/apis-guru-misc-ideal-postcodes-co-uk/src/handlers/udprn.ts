import { Hono } from 'hono'
import { getUdprnUdprnHandler } from '../routes'

export const udprnHandler = new Hono().get(
  '/udprn/:udprn',
  getUdprnUdprnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
