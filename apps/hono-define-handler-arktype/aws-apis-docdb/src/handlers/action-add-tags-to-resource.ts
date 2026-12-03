import { Hono } from 'hono'
import { getActionAddTagsToResourceHandler, postActionAddTagsToResourceHandler } from '../routes'

export const actionAddTagsToResourceHandler = new Hono()
  .get(
    '/#Action=AddTagsToResource',
    getActionAddTagsToResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddTagsToResource',
    postActionAddTagsToResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
