import { Hono } from 'hono'
import { getApiTestHandler } from '../routes'

export const apiTestHandler = new Hono().get(
  '/api.test',
  getApiTestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
