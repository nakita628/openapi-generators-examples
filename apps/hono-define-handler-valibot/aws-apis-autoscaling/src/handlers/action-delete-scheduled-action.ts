import { Hono } from 'hono'
import {
  getActionDeleteScheduledActionHandler,
  postActionDeleteScheduledActionHandler,
} from '../routes'

export const actionDeleteScheduledActionHandler = new Hono()
  .get(
    '/#Action=DeleteScheduledAction',
    getActionDeleteScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteScheduledAction',
    postActionDeleteScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
