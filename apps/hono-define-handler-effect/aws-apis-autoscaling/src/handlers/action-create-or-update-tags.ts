import { Hono } from 'hono'
import { getActionCreateOrUpdateTagsHandler, postActionCreateOrUpdateTagsHandler } from '../routes'

export const actionCreateOrUpdateTagsHandler = new Hono()
  .get(
    '/#Action=CreateOrUpdateTags',
    getActionCreateOrUpdateTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateOrUpdateTags',
    postActionCreateOrUpdateTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
