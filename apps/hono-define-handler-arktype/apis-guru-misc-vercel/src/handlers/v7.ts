import { Hono } from 'hono'
import {
  putV7CertsHandler,
  postV7CertsHandler,
  getV7CertsIdHandler,
  deleteV7CertsIdHandler,
} from '../routes'

export const v7Handler = new Hono()
  .put(
    '/v7/certs',
    putV7CertsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v7/certs',
    postV7CertsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v7/certs/:id',
    getV7CertsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v7/certs/:id',
    deleteV7CertsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
