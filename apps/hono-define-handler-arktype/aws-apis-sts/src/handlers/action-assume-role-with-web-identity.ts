import { Hono } from 'hono'
import {
  getActionAssumeRoleWithWebIdentityHandler,
  postActionAssumeRoleWithWebIdentityHandler,
} from '../routes'

export const actionAssumeRoleWithWebIdentityHandler = new Hono()
  .get(
    '/#Action=AssumeRoleWithWebIdentity',
    getActionAssumeRoleWithWebIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssumeRoleWithWebIdentity',
    postActionAssumeRoleWithWebIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
