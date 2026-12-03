import { Hono } from 'hono'
import { getConfigHandler, getConfigDefaultsHandler } from '../routes'

export const configHandler = new Hono()
  .get(
    '/config',
    getConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/defaults',
    getConfigDefaultsHandler(async (c) => { throw new Error('Not implemented') }),
  )
