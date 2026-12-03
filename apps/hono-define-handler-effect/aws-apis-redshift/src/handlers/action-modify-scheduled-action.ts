import { Hono } from 'hono'
import {
  getActionModifyScheduledActionHandler,
  postActionModifyScheduledActionHandler,
} from '../routes'

export const actionModifyScheduledActionHandler = new Hono()
  .get(
    '/#Action=ModifyScheduledAction',
    getActionModifyScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyScheduledAction',
    postActionModifyScheduledActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
