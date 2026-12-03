import { Hono } from 'hono'
import { getCapabilitiesHandler } from '../routes'

export const capabilitiesHandler = new Hono().get(
  '/capabilities',
  getCapabilitiesHandler(async (c) => { throw new Error('Not implemented') }),
)
