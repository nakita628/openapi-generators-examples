import { Hono } from 'hono'
import {
  getActionDeleteAccountPasswordPolicyHandler,
  postActionDeleteAccountPasswordPolicyHandler,
} from '../routes'

export const actionDeleteAccountPasswordPolicyHandler = new Hono()
  .get(
    '/#Action=DeleteAccountPasswordPolicy',
    getActionDeleteAccountPasswordPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAccountPasswordPolicy',
    postActionDeleteAccountPasswordPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
