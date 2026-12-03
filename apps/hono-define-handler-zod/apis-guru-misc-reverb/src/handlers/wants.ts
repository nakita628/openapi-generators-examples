import { Hono } from 'hono'
import { getWantsHandler, putWantsIdHandler, deleteWantsIdHandler } from '../routes'

export const wantsHandler = new Hono()
  .get(
    '/wants',
    getWantsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wants/:id',
    putWantsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wants/:id',
    deleteWantsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
