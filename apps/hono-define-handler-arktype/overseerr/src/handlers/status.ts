import { Hono } from 'hono'
import { getStatusHandler, getStatusAppdataHandler } from '../routes'

export const statusHandler = new Hono()
  .get(
    '/status',
    getStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/appdata',
    getStatusAppdataHandler(async (c) => { throw new Error('Not implemented') }),
  )
