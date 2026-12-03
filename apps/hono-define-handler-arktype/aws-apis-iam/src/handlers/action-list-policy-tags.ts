import { Hono } from 'hono'
import { getActionListPolicyTagsHandler, postActionListPolicyTagsHandler } from '../routes'

export const actionListPolicyTagsHandler = new Hono()
  .get(
    '/#Action=ListPolicyTags',
    getActionListPolicyTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPolicyTags',
    postActionListPolicyTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
