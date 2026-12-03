import { Hono } from 'hono'
import {
  getActionCreateStoreImageTaskHandler,
  postActionCreateStoreImageTaskHandler,
} from '../routes'

export const actionCreateStoreImageTaskHandler = new Hono()
  .get(
    '/#Action=CreateStoreImageTask',
    getActionCreateStoreImageTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateStoreImageTask',
    postActionCreateStoreImageTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
