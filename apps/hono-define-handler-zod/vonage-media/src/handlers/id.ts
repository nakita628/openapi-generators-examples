import { Hono } from 'hono'
import { deleteIdHandler, getIdInfoHandler, putIdInfoHandler } from '../routes'

export const idHandler = new Hono()
  .delete(
    '/:id',
    deleteIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/info',
    getIdInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:id/info',
    putIdInfoHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
