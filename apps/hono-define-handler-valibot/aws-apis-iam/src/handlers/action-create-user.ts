import { Hono } from 'hono'
import { getActionCreateUserHandler, postActionCreateUserHandler } from '../routes'

export const actionCreateUserHandler = new Hono()
  .get(
    '/#Action=CreateUser',
    getActionCreateUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateUser',
    postActionCreateUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
