import { Hono } from 'hono'
import {
  getActionGetDataProtectionPolicyHandler,
  postActionGetDataProtectionPolicyHandler,
} from '../routes'

export const actionGetDataProtectionPolicyHandler = new Hono()
  .get(
    '/#Action=GetDataProtectionPolicy',
    getActionGetDataProtectionPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetDataProtectionPolicy',
    postActionGetDataProtectionPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
