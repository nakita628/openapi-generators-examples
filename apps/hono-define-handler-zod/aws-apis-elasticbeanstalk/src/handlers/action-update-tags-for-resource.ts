import { Hono } from 'hono'
import {
  getActionUpdateTagsForResourceHandler,
  postActionUpdateTagsForResourceHandler,
} from '../routes'

export const actionUpdateTagsForResourceHandler = new Hono()
  .get(
    '/#Action=UpdateTagsForResource',
    getActionUpdateTagsForResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateTagsForResource',
    postActionUpdateTagsForResourceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
