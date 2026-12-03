import { Hono } from 'hono'
import { getActionPutMetricAlarmHandler, postActionPutMetricAlarmHandler } from '../routes'

export const actionPutMetricAlarmHandler = new Hono()
  .get(
    '/#Action=PutMetricAlarm',
    getActionPutMetricAlarmHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutMetricAlarm',
    postActionPutMetricAlarmHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
