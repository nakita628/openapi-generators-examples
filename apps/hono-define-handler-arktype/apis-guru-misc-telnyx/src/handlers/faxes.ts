import { Hono } from 'hono'
import {
  getFaxesHandler,
  postFaxesHandler,
  getFaxesIdHandler,
  deleteFaxesIdHandler,
  postFaxesIdActionsRefreshHandler,
} from '../routes'

export const faxesHandler = new Hono()
  .get(
    '/faxes',
    getFaxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faxes',
    postFaxesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/faxes/:id',
    getFaxesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/faxes/:id',
    deleteFaxesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faxes/:id/actions/refresh',
    postFaxesIdActionsRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
