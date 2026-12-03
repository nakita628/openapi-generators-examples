import { Hono } from 'hono'
import { getActionChangePasswordHandler, postActionChangePasswordHandler } from '../routes'

export const actionChangePasswordHandler = new Hono()
  .get(
    '/#Action=ChangePassword',
    getActionChangePasswordHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ChangePassword',
    postActionChangePasswordHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
