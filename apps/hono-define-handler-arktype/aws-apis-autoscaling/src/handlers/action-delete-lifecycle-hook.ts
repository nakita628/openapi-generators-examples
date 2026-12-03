import { Hono } from 'hono'
import {
  getActionDeleteLifecycleHookHandler,
  postActionDeleteLifecycleHookHandler,
} from '../routes'

export const actionDeleteLifecycleHookHandler = new Hono()
  .get(
    '/#Action=DeleteLifecycleHook',
    getActionDeleteLifecycleHookHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLifecycleHook',
    postActionDeleteLifecycleHookHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
