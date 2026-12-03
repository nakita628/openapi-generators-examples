import { Hono } from 'hono'
import { postHooksHandler, deleteHooksIdHandler } from '../routes'

export const hooksHandler = new Hono()
  .post(
    '/hooks',
    postHooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/hooks/:id',
    deleteHooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
