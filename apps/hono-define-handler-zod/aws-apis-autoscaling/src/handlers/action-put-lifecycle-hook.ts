import { Hono } from 'hono'
import { getActionPutLifecycleHookHandler, postActionPutLifecycleHookHandler } from '../routes'

export const actionPutLifecycleHookHandler = new Hono()
  .get(
    '/#Action=PutLifecycleHook',
    getActionPutLifecycleHookHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutLifecycleHook',
    postActionPutLifecycleHookHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
