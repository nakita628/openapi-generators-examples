import { Hono } from 'hono'
import { getTokenHandler, deleteTokenHandler } from '../routes'

export const tokenHandler = new Hono()
  .get(
    '/token',
    getTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/token',
    deleteTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
