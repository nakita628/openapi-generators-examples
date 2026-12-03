import { Hono } from 'hono'
import { getPublicConfigHandler, getPublicConfigDefaultsHandler } from '../routes'

export const publicHandler = new Hono()
  .get(
    '/public/config',
    getPublicConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/config/defaults',
    getPublicConfigDefaultsHandler(async (c) => { throw new Error('Not implemented') }),
  )
