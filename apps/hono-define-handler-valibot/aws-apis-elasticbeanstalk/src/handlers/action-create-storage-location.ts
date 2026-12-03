import { Hono } from 'hono'
import {
  getActionCreateStorageLocationHandler,
  postActionCreateStorageLocationHandler,
} from '../routes'

export const actionCreateStorageLocationHandler = new Hono()
  .get(
    '/#Action=CreateStorageLocation',
    getActionCreateStorageLocationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateStorageLocation',
    postActionCreateStorageLocationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
