import { Hono } from 'hono'
import {
  getActionCompleteLifecycleActionHandler,
  postActionCompleteLifecycleActionHandler,
} from '../routes'

export const actionCompleteLifecycleActionHandler = new Hono()
  .get(
    '/#Action=CompleteLifecycleAction',
    getActionCompleteLifecycleActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CompleteLifecycleAction',
    postActionCompleteLifecycleActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
