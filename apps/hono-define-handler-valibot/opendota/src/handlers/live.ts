import { Hono } from 'hono'
import { getLiveHandler } from '../routes'

export const liveHandler = new Hono().get(
  '/live',
  getLiveHandler(async (c) => { throw new Error('Not implemented') }),
)
