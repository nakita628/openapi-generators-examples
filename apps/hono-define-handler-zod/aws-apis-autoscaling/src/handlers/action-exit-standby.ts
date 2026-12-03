import { Hono } from 'hono'
import { getActionExitStandbyHandler, postActionExitStandbyHandler } from '../routes'

export const actionExitStandbyHandler = new Hono()
  .get(
    '/#Action=ExitStandby',
    getActionExitStandbyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ExitStandby',
    postActionExitStandbyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
