import { Hono } from 'hono'
import {
  getActionGetContextKeysForPrincipalPolicyHandler,
  postActionGetContextKeysForPrincipalPolicyHandler,
} from '../routes'

export const actionGetContextKeysForPrincipalPolicyHandler = new Hono()
  .get(
    '/#Action=GetContextKeysForPrincipalPolicy',
    getActionGetContextKeysForPrincipalPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetContextKeysForPrincipalPolicy',
    postActionGetContextKeysForPrincipalPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
