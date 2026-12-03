import { Hono } from 'hono'
import { getActionDeleteTagsHandler, postActionDeleteTagsHandler } from '../routes'

export const actionDeleteTagsHandler = new Hono()
  .get(
    '/#Action=DeleteTags',
    getActionDeleteTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTags',
    postActionDeleteTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
