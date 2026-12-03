import { Hono } from 'hono'
import { getActionListGroupsForUserHandler, postActionListGroupsForUserHandler } from '../routes'

export const actionListGroupsForUserHandler = new Hono()
  .get(
    '/#Action=ListGroupsForUser',
    getActionListGroupsForUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListGroupsForUser',
    postActionListGroupsForUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
