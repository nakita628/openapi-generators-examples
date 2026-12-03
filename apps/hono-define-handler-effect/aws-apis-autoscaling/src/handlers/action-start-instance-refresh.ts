import { Hono } from 'hono'
import {
  getActionStartInstanceRefreshHandler,
  postActionStartInstanceRefreshHandler,
} from '../routes'

export const actionStartInstanceRefreshHandler = new Hono()
  .get(
    '/#Action=StartInstanceRefresh',
    getActionStartInstanceRefreshHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartInstanceRefresh',
    postActionStartInstanceRefreshHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
