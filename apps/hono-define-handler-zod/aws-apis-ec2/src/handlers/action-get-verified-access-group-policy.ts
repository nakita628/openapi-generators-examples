import { Hono } from 'hono'
import {
  getActionGetVerifiedAccessGroupPolicyHandler,
  postActionGetVerifiedAccessGroupPolicyHandler,
} from '../routes'

export const actionGetVerifiedAccessGroupPolicyHandler = new Hono()
  .get(
    '/#Action=GetVerifiedAccessGroupPolicy',
    getActionGetVerifiedAccessGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetVerifiedAccessGroupPolicy',
    postActionGetVerifiedAccessGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
