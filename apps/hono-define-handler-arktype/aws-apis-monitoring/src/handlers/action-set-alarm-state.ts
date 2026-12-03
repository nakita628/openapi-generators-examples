import { Hono } from 'hono'
import { getActionSetAlarmStateHandler, postActionSetAlarmStateHandler } from '../routes'

export const actionSetAlarmStateHandler = new Hono()
  .get(
    '/#Action=SetAlarmState',
    getActionSetAlarmStateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetAlarmState',
    postActionSetAlarmStateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
