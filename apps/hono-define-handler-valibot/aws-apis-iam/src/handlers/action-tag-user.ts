import { Hono } from 'hono'
import { getActionTagUserHandler, postActionTagUserHandler } from '../routes'

export const actionTagUserHandler = new Hono()
  .get(
    '/#Action=TagUser',
    getActionTagUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TagUser',
    postActionTagUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
