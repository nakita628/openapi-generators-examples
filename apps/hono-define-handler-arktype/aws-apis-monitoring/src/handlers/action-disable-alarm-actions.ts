import { Hono } from 'hono'
import {
  getActionDisableAlarmActionsHandler,
  postActionDisableAlarmActionsHandler,
} from '../routes'

export const actionDisableAlarmActionsHandler = new Hono()
  .get(
    '/#Action=DisableAlarmActions',
    getActionDisableAlarmActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableAlarmActions',
    postActionDisableAlarmActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
