import { Hono } from 'hono'
import {
  getActionGetContextKeysForCustomPolicyHandler,
  postActionGetContextKeysForCustomPolicyHandler,
} from '../routes'

export const actionGetContextKeysForCustomPolicyHandler = new Hono()
  .get(
    '/#Action=GetContextKeysForCustomPolicy',
    getActionGetContextKeysForCustomPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetContextKeysForCustomPolicy',
    postActionGetContextKeysForCustomPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
