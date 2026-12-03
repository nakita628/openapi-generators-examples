import { Hono } from 'hono'
import { getWaitForTaskHandler } from '../routes'

export const waitForTaskHandler = new Hono().get(
  '/waitForTask',
  getWaitForTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
