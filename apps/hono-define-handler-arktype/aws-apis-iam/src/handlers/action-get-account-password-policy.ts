import { Hono } from 'hono'
import {
  getActionGetAccountPasswordPolicyHandler,
  postActionGetAccountPasswordPolicyHandler,
} from '../routes'

export const actionGetAccountPasswordPolicyHandler = new Hono()
  .get(
    '/#Action=GetAccountPasswordPolicy',
    getActionGetAccountPasswordPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAccountPasswordPolicy',
    postActionGetAccountPasswordPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
