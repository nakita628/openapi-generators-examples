import { Hono } from 'hono'
import { getAddonsIndexHandler, getAddonsIdIndexHandler } from '../routes'

export const addonsHandler = new Hono()
  .get(
    '/addons/',
    getAddonsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addons/:id/',
    getAddonsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
