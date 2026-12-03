import { Hono } from 'hono'
import {
  getCongressHandler,
  getCongressCongressHandler,
  getCongressCurrentHandler,
} from '../routes'

export const congressHandler = new Hono()
  .get(
    '/congress',
    getCongressHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/congress/:congress',
    getCongressCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/congress/current',
    getCongressCurrentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
