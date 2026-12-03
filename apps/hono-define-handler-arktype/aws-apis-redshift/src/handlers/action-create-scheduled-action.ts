import { Hono } from 'hono'
import {
  getActionCreateScheduledActionHandler,
  postActionCreateScheduledActionHandler,
} from '../routes'

export const actionCreateScheduledActionHandler = new Hono()
  .get(
    '/#Action=CreateScheduledAction',
    getActionCreateScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateScheduledAction',
    postActionCreateScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
