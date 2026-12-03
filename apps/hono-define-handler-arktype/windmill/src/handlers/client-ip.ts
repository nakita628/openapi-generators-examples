import { Hono } from 'hono'
import { getClientIpHandler } from '../routes'

export const clientIpHandler = new Hono().get(
  '/client_ip',
  getClientIpHandler(async (c) => { throw new Error('Not implemented') }),
)
