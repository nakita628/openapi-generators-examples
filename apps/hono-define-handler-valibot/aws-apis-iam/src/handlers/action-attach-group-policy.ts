import { Hono } from 'hono'
import { getActionAttachGroupPolicyHandler, postActionAttachGroupPolicyHandler } from '../routes'

export const actionAttachGroupPolicyHandler = new Hono()
  .get(
    '/#Action=AttachGroupPolicy',
    getActionAttachGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachGroupPolicy',
    postActionAttachGroupPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
