import { Hono } from 'hono'
import { getUserPersonItemIdHandler, putUserPersonItemIdHandler } from '../routes'

export const userPersonHandler = new Hono()
  .get(
    '/user-person/:itemId',
    getUserPersonItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user-person/:itemId',
    putUserPersonItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
