import { Hono } from 'hono'
import {
  getSecretIndexHandler,
  putSecretIndexHandler,
  postSecretIndexHandler,
  getSecretNameHandler,
  deleteSecretNameHandler,
} from '../routes'

export const secretHandler = new Hono()
  .get(
    '/secret/',
    getSecretIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/secret/',
    putSecretIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/secret/',
    postSecretIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/secret/:name',
    getSecretNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/secret/:name',
    deleteSecretNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
