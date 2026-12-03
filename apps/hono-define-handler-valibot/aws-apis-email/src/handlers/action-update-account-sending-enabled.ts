import { Hono } from 'hono'
import {
  getActionUpdateAccountSendingEnabledHandler,
  postActionUpdateAccountSendingEnabledHandler,
} from '../routes'

export const actionUpdateAccountSendingEnabledHandler = new Hono()
  .get(
    '/#Action=UpdateAccountSendingEnabled',
    getActionUpdateAccountSendingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateAccountSendingEnabled',
    postActionUpdateAccountSendingEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
