import { Hono } from 'hono'
import { getTransfersIdHandler, putTransfersIdHandler, deleteTransfersIdHandler } from '../routes'

export const transfersHandler = new Hono()
  .get(
    '/transfers/:id',
    getTransfersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/transfers/:id',
    putTransfersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transfers/:id',
    deleteTransfersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
