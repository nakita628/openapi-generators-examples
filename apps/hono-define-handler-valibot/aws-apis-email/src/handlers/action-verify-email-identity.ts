import { Hono } from 'hono'
import {
  getActionVerifyEmailIdentityHandler,
  postActionVerifyEmailIdentityHandler,
} from '../routes'

export const actionVerifyEmailIdentityHandler = new Hono()
  .get(
    '/#Action=VerifyEmailIdentity',
    getActionVerifyEmailIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=VerifyEmailIdentity',
    postActionVerifyEmailIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
