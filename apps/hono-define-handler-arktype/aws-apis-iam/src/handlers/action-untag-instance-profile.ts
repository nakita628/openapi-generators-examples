import { Hono } from 'hono'
import {
  getActionUntagInstanceProfileHandler,
  postActionUntagInstanceProfileHandler,
} from '../routes'

export const actionUntagInstanceProfileHandler = new Hono()
  .get(
    '/#Action=UntagInstanceProfile',
    getActionUntagInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UntagInstanceProfile',
    postActionUntagInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
