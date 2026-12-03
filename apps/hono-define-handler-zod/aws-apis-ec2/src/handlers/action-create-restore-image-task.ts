import { Hono } from 'hono'
import {
  getActionCreateRestoreImageTaskHandler,
  postActionCreateRestoreImageTaskHandler,
} from '../routes'

export const actionCreateRestoreImageTaskHandler = new Hono()
  .get(
    '/#Action=CreateRestoreImageTask',
    getActionCreateRestoreImageTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateRestoreImageTask',
    postActionCreateRestoreImageTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
