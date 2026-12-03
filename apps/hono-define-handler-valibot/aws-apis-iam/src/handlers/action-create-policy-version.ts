import { Hono } from 'hono'
import {
  getActionCreatePolicyVersionHandler,
  postActionCreatePolicyVersionHandler,
} from '../routes'

export const actionCreatePolicyVersionHandler = new Hono()
  .get(
    '/#Action=CreatePolicyVersion',
    getActionCreatePolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreatePolicyVersion',
    postActionCreatePolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
