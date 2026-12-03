import { Hono } from 'hono'
import {
  getActionListTagsForResourceHandler,
  postActionListTagsForResourceHandler,
} from '../routes'

export const actionListTagsForResourceHandler = new Hono()
  .get(
    '/#Action=ListTagsForResource',
    getActionListTagsForResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListTagsForResource',
    postActionListTagsForResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
