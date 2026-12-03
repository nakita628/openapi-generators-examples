import { Hono } from 'hono'
import { getIpHandler } from '../routes'

export const ipHandler = new Hono().get(
  '/ip',
  getIpHandler(async (c) => { throw new Error('Not implemented') }),
)
