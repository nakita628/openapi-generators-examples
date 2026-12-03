import { Hono } from 'hono'
import { getIpsHandler } from '../routes'

export const ipsHandler = new Hono().get(
  '/ips',
  getIpsHandler(async (c) => { throw new Error('Not implemented') }),
)
