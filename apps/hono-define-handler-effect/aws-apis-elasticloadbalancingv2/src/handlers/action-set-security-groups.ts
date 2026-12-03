import { Hono } from 'hono'
import { getActionSetSecurityGroupsHandler, postActionSetSecurityGroupsHandler } from '../routes'

export const actionSetSecurityGroupsHandler = new Hono()
  .get(
    '/#Action=SetSecurityGroups',
    getActionSetSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetSecurityGroups',
    postActionSetSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
