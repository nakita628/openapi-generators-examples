import { Hono } from 'hono'
import { getActionVerifyEmailAddressHandler, postActionVerifyEmailAddressHandler } from '../routes'

export const actionVerifyEmailAddressHandler = new Hono()
  .get(
    '/#Action=VerifyEmailAddress',
    getActionVerifyEmailAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=VerifyEmailAddress',
    postActionVerifyEmailAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
