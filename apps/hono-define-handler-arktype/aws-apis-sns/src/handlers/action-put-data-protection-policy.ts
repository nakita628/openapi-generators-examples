import { Hono } from 'hono'
import {
  getActionPutDataProtectionPolicyHandler,
  postActionPutDataProtectionPolicyHandler,
} from '../routes'

export const actionPutDataProtectionPolicyHandler = new Hono()
  .get(
    '/#Action=PutDataProtectionPolicy',
    getActionPutDataProtectionPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutDataProtectionPolicy',
    postActionPutDataProtectionPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
