import { Hono } from 'hono'
import { getActionEnableAlarmActionsHandler, postActionEnableAlarmActionsHandler } from '../routes'

export const actionEnableAlarmActionsHandler = new Hono()
  .get(
    '/#Action=EnableAlarmActions',
    getActionEnableAlarmActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableAlarmActions',
    postActionEnableAlarmActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
