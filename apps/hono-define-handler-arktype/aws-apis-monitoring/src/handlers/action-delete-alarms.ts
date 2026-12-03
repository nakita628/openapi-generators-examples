import { Hono } from 'hono'
import { getActionDeleteAlarmsHandler, postActionDeleteAlarmsHandler } from '../routes'

export const actionDeleteAlarmsHandler = new Hono()
  .get(
    '/#Action=DeleteAlarms',
    getActionDeleteAlarmsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAlarms',
    postActionDeleteAlarmsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
