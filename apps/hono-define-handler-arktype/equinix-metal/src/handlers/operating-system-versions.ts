import { Hono } from 'hono'
import { getOperatingSystemVersionsHandler } from '../routes'

export const operatingSystemVersionsHandler = new Hono().get(
  '/operating-system-versions',
  getOperatingSystemVersionsHandler(async (c) => { throw new Error('Not implemented') }),
)
