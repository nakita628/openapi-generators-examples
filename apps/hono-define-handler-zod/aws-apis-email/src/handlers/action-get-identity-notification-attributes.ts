import { Hono } from 'hono'
import {
  getActionGetIdentityNotificationAttributesHandler,
  postActionGetIdentityNotificationAttributesHandler,
} from '../routes'

export const actionGetIdentityNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=GetIdentityNotificationAttributes',
    getActionGetIdentityNotificationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIdentityNotificationAttributes',
    postActionGetIdentityNotificationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
