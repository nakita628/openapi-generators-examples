import { Hono } from 'hono'
import { getActionListUserTagsHandler, postActionListUserTagsHandler } from '../routes'

export const actionListUserTagsHandler = new Hono()
  .get(
    '/#Action=ListUserTags',
    getActionListUserTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListUserTags',
    postActionListUserTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
