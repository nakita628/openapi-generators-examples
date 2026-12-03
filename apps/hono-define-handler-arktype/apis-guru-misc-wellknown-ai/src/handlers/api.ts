import { Hono } from 'hono'
import { getApiPluginsHandler } from '../routes'

export const apiHandler = new Hono().get(
  '/api/plugins',
  getApiPluginsHandler(async (c) => { throw new Error('Not implemented') }),
)
