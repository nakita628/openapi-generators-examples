import { Hono } from 'hono'
import {
  getActionDeleteIdentityPolicyHandler,
  postActionDeleteIdentityPolicyHandler,
} from '../routes'

export const actionDeleteIdentityPolicyHandler = new Hono()
  .get(
    '/#Action=DeleteIdentityPolicy',
    getActionDeleteIdentityPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteIdentityPolicy',
    postActionDeleteIdentityPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
