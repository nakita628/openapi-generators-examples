import { Hono } from 'hono'
import { getApiHandler } from '../routes'

export const apiHandler = new Hono().get(
  '/__api__',
  getApiHandler(async (c) => { throw new Error('Not implemented') }),
)
