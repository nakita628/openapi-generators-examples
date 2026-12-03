import { Hono } from 'hono'
import { getActionPutCompositeAlarmHandler, postActionPutCompositeAlarmHandler } from '../routes'

export const actionPutCompositeAlarmHandler = new Hono()
  .get(
    '/#Action=PutCompositeAlarm',
    getActionPutCompositeAlarmHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutCompositeAlarm',
    postActionPutCompositeAlarmHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
