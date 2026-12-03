import { Hono } from 'hono'
import {
  getActionListInstanceProfileTagsHandler,
  postActionListInstanceProfileTagsHandler,
} from '../routes'

export const actionListInstanceProfileTagsHandler = new Hono()
  .get(
    '/#Action=ListInstanceProfileTags',
    getActionListInstanceProfileTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListInstanceProfileTags',
    postActionListInstanceProfileTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
