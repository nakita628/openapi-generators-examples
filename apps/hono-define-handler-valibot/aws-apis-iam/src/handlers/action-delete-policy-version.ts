import { Hono } from 'hono'
import {
  getActionDeletePolicyVersionHandler,
  postActionDeletePolicyVersionHandler,
} from '../routes'

export const actionDeletePolicyVersionHandler = new Hono()
  .get(
    '/#Action=DeletePolicyVersion',
    getActionDeletePolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeletePolicyVersion',
    postActionDeletePolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
