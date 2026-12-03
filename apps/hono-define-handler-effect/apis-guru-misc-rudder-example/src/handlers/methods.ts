import { Hono } from 'hono'
import { getMethodsHandler, postMethodsReloadHandler } from '../routes'

export const methodsHandler = new Hono()
  .get(
    '/methods',
    getMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/methods/reload',
    postMethodsReloadHandler(async (c) => { throw new Error('Not implemented') }),
  )
