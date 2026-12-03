import { Hono } from 'hono'
import { getWaitForAppTaskHandler } from '../routes'

export const waitForAppTaskHandler = new Hono().get(
  '/waitForAppTask',
  getWaitForAppTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
