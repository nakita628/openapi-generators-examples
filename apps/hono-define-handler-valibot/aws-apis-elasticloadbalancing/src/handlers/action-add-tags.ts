import { Hono } from 'hono'
import { getActionAddTagsHandler, postActionAddTagsHandler } from '../routes'

export const actionAddTagsHandler = new Hono()
  .get(
    '/#Action=AddTags',
    getActionAddTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddTags',
    postActionAddTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
