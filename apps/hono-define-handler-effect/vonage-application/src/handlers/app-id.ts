import { Hono } from 'hono'
import { getAppIdHandler, putAppIdHandler, deleteAppIdHandler } from '../routes'

export const appIdHandler = new Hono()
  .get(
    '/:app_id',
    getAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:app_id',
    putAppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:app_id',
    deleteAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
