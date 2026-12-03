import { Hono } from 'hono'
import {
  getActionRollbackInstanceRefreshHandler,
  postActionRollbackInstanceRefreshHandler,
} from '../routes'

export const actionRollbackInstanceRefreshHandler = new Hono()
  .get(
    '/#Action=RollbackInstanceRefresh',
    getActionRollbackInstanceRefreshHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RollbackInstanceRefresh',
    postActionRollbackInstanceRefreshHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
