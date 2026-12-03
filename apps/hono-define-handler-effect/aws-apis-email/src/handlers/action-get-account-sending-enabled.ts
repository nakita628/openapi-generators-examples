import { Hono } from 'hono'
import {
  getActionGetAccountSendingEnabledHandler,
  postActionGetAccountSendingEnabledHandler,
} from '../routes'

export const actionGetAccountSendingEnabledHandler = new Hono()
  .get(
    '/#Action=GetAccountSendingEnabled',
    getActionGetAccountSendingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAccountSendingEnabled',
    postActionGetAccountSendingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
