import { Hono } from 'hono'
import {
  getCredentialsHandler,
  postCredentialsHandler,
  getCredentialsIdHandler,
  putCredentialsIdHandler,
  deleteCredentialsIdHandler,
} from '../routes'

export const credentialsHandler = new Hono()
  .get(
    '/credentials',
    getCredentialsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credentials',
    postCredentialsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credentials/:id',
    getCredentialsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/credentials/:id',
    putCredentialsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/credentials/:id',
    deleteCredentialsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
