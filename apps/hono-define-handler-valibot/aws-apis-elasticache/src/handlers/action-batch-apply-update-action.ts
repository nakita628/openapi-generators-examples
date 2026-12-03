import { Hono } from 'hono'
import {
  getActionBatchApplyUpdateActionHandler,
  postActionBatchApplyUpdateActionHandler,
} from '../routes'

export const actionBatchApplyUpdateActionHandler = new Hono()
  .get(
    '/#Action=BatchApplyUpdateAction',
    getActionBatchApplyUpdateActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BatchApplyUpdateAction',
    postActionBatchApplyUpdateActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
