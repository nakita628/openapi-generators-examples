import { Hono } from 'hono'
import { getGetUtcTimeHandler } from '../routes'

export const getUtcTimeHandler = new Hono().get(
  '/GetUtcTime',
  getGetUtcTimeHandler(async (c) => { throw new Error('Not implemented') }),
)
