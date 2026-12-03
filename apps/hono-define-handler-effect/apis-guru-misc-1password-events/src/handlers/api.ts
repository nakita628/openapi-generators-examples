import { Hono } from 'hono'
import {
  getApiAuthIntrospectHandler,
  postApiV1ItemusagesHandler,
  postApiV1SigninattemptsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/auth/introspect',
    getApiAuthIntrospectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/itemusages',
    postApiV1ItemusagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/signinattempts',
    postApiV1SigninattemptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
