import { Hono } from 'hono'
import {
  getActionModifyVerifiedAccessGroupPolicyHandler,
  postActionModifyVerifiedAccessGroupPolicyHandler,
} from '../routes'

export const actionModifyVerifiedAccessGroupPolicyHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessGroupPolicy',
    getActionModifyVerifiedAccessGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVerifiedAccessGroupPolicy',
    postActionModifyVerifiedAccessGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
