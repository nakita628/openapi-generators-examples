import { Hono } from 'hono'
import {
  getActionUpdateAccountPasswordPolicyHandler,
  postActionUpdateAccountPasswordPolicyHandler,
} from '../routes'

export const actionUpdateAccountPasswordPolicyHandler = new Hono()
  .get(
    '/#Action=UpdateAccountPasswordPolicy',
    getActionUpdateAccountPasswordPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateAccountPasswordPolicy',
    postActionUpdateAccountPasswordPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
