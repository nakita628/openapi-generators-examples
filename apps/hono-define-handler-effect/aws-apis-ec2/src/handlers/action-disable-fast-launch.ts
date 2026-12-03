import { Hono } from 'hono'
import { getActionDisableFastLaunchHandler, postActionDisableFastLaunchHandler } from '../routes'

export const actionDisableFastLaunchHandler = new Hono()
  .get(
    '/#Action=DisableFastLaunch',
    getActionDisableFastLaunchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableFastLaunch',
    postActionDisableFastLaunchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
