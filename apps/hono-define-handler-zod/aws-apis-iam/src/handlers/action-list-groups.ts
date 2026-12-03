import { Hono } from 'hono'
import { getActionListGroupsHandler, postActionListGroupsHandler } from '../routes'

export const actionListGroupsHandler = new Hono()
  .get(
    '/#Action=ListGroups',
    getActionListGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListGroups',
    postActionListGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
