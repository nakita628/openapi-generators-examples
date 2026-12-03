import { Hono } from 'hono'
import {
  postApiAppHandler,
  getApiAppClientIdHandler,
  putApiAppClientIdHandler,
  deleteApiAppClientIdHandler,
  getApiAppListHandler,
} from '../routes'

export const apiAppHandler = new Hono()
  .post(
    '/api_app',
    postApiAppHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_app/:client_id',
    getApiAppClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api_app/:client_id',
    putApiAppClientIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api_app/:client_id',
    deleteApiAppClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_app/list',
    getApiAppListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
