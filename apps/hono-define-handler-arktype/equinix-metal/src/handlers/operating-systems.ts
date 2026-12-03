import { Hono } from 'hono'
import { getOperatingSystemsHandler } from '../routes'

export const operatingSystemsHandler = new Hono().get(
  '/operating-systems',
  getOperatingSystemsHandler(async (c) => { throw new Error('Not implemented') }),
)
