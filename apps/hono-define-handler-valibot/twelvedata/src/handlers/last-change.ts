import { Hono } from 'hono'
import { getLastChangeEndpointHandler } from '../routes'

export const lastChangeHandler = new Hono().get(
  '/last_change/:endpoint',
  getLastChangeEndpointHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
