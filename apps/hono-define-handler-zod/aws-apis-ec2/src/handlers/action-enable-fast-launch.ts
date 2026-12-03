import { Hono } from 'hono'
import { getActionEnableFastLaunchHandler, postActionEnableFastLaunchHandler } from '../routes'

export const actionEnableFastLaunchHandler = new Hono()
  .get(
    '/#Action=EnableFastLaunch',
    getActionEnableFastLaunchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableFastLaunch',
    postActionEnableFastLaunchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
