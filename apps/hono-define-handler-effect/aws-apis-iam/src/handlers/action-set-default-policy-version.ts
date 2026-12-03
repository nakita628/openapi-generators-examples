import { Hono } from 'hono'
import {
  getActionSetDefaultPolicyVersionHandler,
  postActionSetDefaultPolicyVersionHandler,
} from '../routes'

export const actionSetDefaultPolicyVersionHandler = new Hono()
  .get(
    '/#Action=SetDefaultPolicyVersion',
    getActionSetDefaultPolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetDefaultPolicyVersion',
    postActionSetDefaultPolicyVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
