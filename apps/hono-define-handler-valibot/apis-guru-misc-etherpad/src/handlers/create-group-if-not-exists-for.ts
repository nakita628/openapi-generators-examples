import { Hono } from 'hono'
import {
  getCreateGroupIfNotExistsForHandler,
  postCreateGroupIfNotExistsForHandler,
} from '../routes'

export const createGroupIfNotExistsForHandler = new Hono()
  .get(
    '/createGroupIfNotExistsFor',
    getCreateGroupIfNotExistsForHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createGroupIfNotExistsFor',
    postCreateGroupIfNotExistsForHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
