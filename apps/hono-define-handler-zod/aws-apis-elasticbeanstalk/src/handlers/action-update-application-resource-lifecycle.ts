import { Hono } from 'hono'
import {
  getActionUpdateApplicationResourceLifecycleHandler,
  postActionUpdateApplicationResourceLifecycleHandler,
} from '../routes'

export const actionUpdateApplicationResourceLifecycleHandler = new Hono()
  .get(
    '/#Action=UpdateApplicationResourceLifecycle',
    getActionUpdateApplicationResourceLifecycleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateApplicationResourceLifecycle',
    postActionUpdateApplicationResourceLifecycleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
