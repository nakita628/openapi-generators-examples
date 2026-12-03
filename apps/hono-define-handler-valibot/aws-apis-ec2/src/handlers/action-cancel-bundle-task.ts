import { Hono } from 'hono'
import { getActionCancelBundleTaskHandler, postActionCancelBundleTaskHandler } from '../routes'

export const actionCancelBundleTaskHandler = new Hono()
  .get(
    '/#Action=CancelBundleTask',
    getActionCancelBundleTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelBundleTask',
    postActionCancelBundleTaskHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
