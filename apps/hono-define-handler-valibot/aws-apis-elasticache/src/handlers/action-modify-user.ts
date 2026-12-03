import { Hono } from 'hono'
import { getActionModifyUserHandler, postActionModifyUserHandler } from '../routes'

export const actionModifyUserHandler = new Hono()
  .get(
    '/#Action=ModifyUser',
    getActionModifyUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyUser',
    postActionModifyUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
