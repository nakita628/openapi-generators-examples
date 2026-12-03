import { Hono } from 'hono'
import { getMeHandler, getMePlanHandler } from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/plan',
    getMePlanHandler(async (c) => { throw new Error('Not implemented') }),
  )
