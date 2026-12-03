import { Hono } from 'hono'
import {
  getCredentialsHandler,
  postCredentialsHandler,
  getCredentialsNameHandler,
  deleteCredentialsNameHandler,
  patchCredentialsNameHandler,
} from '../routes'

export const credentialsHandler = new Hono()
  .get(
    '/credentials',
    getCredentialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credentials',
    postCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credentials/:name',
    getCredentialsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/credentials/:name',
    deleteCredentialsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/credentials/:name',
    patchCredentialsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
