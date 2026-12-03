import { Hono } from 'hono'
import { getActionCreateTagsHandler, postActionCreateTagsHandler } from '../routes'

export const actionCreateTagsHandler = new Hono()
  .get(
    '/#Action=CreateTags',
    getActionCreateTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTags',
    postActionCreateTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
