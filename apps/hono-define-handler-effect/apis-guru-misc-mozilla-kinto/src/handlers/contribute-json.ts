import { Hono } from 'hono'
import { getContributeJsonHandler } from '../routes'

export const contributeJsonHandler = new Hono().get(
  '/contribute.json',
  getContributeJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
