import { Hono } from 'hono'
import { getActionRemoveTagsHandler, postActionRemoveTagsHandler } from '../routes'

export const actionRemoveTagsHandler = new Hono()
  .get(
    '/#Action=RemoveTags',
    getActionRemoveTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveTags',
    postActionRemoveTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
