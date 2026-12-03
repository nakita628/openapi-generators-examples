import { Hono } from 'hono'
import { getActionGetUserHandler, postActionGetUserHandler } from '../routes'

export const actionGetUserHandler = new Hono()
  .get(
    '/#Action=GetUser',
    getActionGetUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetUser',
    postActionGetUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
