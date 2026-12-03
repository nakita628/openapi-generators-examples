import { Hono } from 'hono'
import { putNestedTestHandler } from '../routes'

export const nestedTestHandler = new Hono().put(
  '/nestedTest',
  putNestedTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
