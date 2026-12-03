import { Hono } from 'hono'
import { getActionRestartAppServerHandler, postActionRestartAppServerHandler } from '../routes'

export const actionRestartAppServerHandler = new Hono()
  .get(
    '/#Action=RestartAppServer',
    getActionRestartAppServerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestartAppServer',
    postActionRestartAppServerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
