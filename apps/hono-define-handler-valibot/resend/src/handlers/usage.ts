import { Hono } from 'hono'
import { getUsageHandler } from '../routes'

export const usageHandler = new Hono().get(
  '/usage',
  getUsageHandler(async (c) => { throw new Error('Not implemented') }),
)
