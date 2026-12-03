import { Hono } from 'hono'
import {
  getActionRemoveTagsFromResourceHandler,
  postActionRemoveTagsFromResourceHandler,
} from '../routes'

export const actionRemoveTagsFromResourceHandler = new Hono()
  .get(
    '/#Action=RemoveTagsFromResource',
    getActionRemoveTagsFromResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveTagsFromResource',
    postActionRemoveTagsFromResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
