import { Hono } from 'hono'
import { getNewApikeyHandler, getNewGroupHandler, getNewServiceHandler } from '../routes'

export const newHandler = new Hono()
  .get(
    '/new/apikey',
    getNewApikeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/new/group',
    getNewGroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/new/service',
    getNewServiceHandler(async (c) => { throw new Error('Not implemented') }),
  )
