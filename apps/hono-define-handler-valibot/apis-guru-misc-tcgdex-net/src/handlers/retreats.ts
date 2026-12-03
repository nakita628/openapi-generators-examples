import { Hono } from 'hono'
import { getRetreatsHandler, getRetreatsRetreatHandler } from '../routes'

export const retreatsHandler = new Hono()
  .get(
    '/retreats',
    getRetreatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retreats/:retreat',
    getRetreatsRetreatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
