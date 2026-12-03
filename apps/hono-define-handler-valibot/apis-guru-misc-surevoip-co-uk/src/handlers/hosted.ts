import { Hono } from 'hono'
import { getHostedHandler } from '../routes'

export const hostedHandler = new Hono().get(
  '/hosted',
  getHostedHandler(async (c) => { throw new Error('Not implemented') }),
)
