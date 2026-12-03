import { Hono } from 'hono'
import { getActionListRoleTagsHandler, postActionListRoleTagsHandler } from '../routes'

export const actionListRoleTagsHandler = new Hono()
  .get(
    '/#Action=ListRoleTags',
    getActionListRoleTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListRoleTags',
    postActionListRoleTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
