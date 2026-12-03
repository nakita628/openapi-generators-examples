import { Hono } from 'hono'
import {
  getCreateAuthorIfNotExistsForHandler,
  postCreateAuthorIfNotExistsForHandler,
} from '../routes'

export const createAuthorIfNotExistsForHandler = new Hono()
  .get(
    '/createAuthorIfNotExistsFor',
    getCreateAuthorIfNotExistsForHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createAuthorIfNotExistsFor',
    postCreateAuthorIfNotExistsForHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
