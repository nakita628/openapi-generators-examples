import { Hono } from 'hono'
import {
  getActionSetIdentityHeadersInNotificationsEnabledHandler,
  postActionSetIdentityHeadersInNotificationsEnabledHandler,
} from '../routes'

export const actionSetIdentityHeadersInNotificationsEnabledHandler = new Hono()
  .get(
    '/#Action=SetIdentityHeadersInNotificationsEnabled',
    getActionSetIdentityHeadersInNotificationsEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetIdentityHeadersInNotificationsEnabled',
    postActionSetIdentityHeadersInNotificationsEnabledHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
