import { Hono } from 'hono'
import { getActionAddUserToGroupHandler, postActionAddUserToGroupHandler } from '../routes'

export const actionAddUserToGroupHandler = new Hono()
  .get(
    '/#Action=AddUserToGroup',
    getActionAddUserToGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddUserToGroup',
    postActionAddUserToGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
