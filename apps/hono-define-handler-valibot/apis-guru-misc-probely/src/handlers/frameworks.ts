import { Hono } from 'hono'
import { getFrameworksIndexHandler, getFrameworksIdIndexHandler } from '../routes'

export const frameworksHandler = new Hono()
  .get(
    '/frameworks/',
    getFrameworksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/frameworks/:id/',
    getFrameworksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
