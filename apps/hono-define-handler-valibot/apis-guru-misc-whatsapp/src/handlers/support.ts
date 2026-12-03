import { Hono } from 'hono'
import { getSupportHandler } from '../routes'

export const supportHandler = new Hono().get(
  '/support',
  getSupportHandler(async (c) => { throw new Error('Not implemented') }),
)
