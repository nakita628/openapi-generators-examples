import { Hono } from 'hono'
import { getEntitiesHandler, postEntitiesHandler } from '../routes'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    getEntitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entities',
    postEntitiesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
