import { Hono } from 'hono'
import {
  getActionCancelInstanceRefreshHandler,
  postActionCancelInstanceRefreshHandler,
} from '../routes'

export const actionCancelInstanceRefreshHandler = new Hono()
  .get(
    '/#Action=CancelInstanceRefresh',
    getActionCancelInstanceRefreshHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelInstanceRefresh',
    postActionCancelInstanceRefreshHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
