import { Hono } from 'hono'
import { getActionUntagUserHandler, postActionUntagUserHandler } from '../routes'

export const actionUntagUserHandler = new Hono()
  .get(
    '/#Action=UntagUser',
    getActionUntagUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagUser',
    postActionUntagUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
