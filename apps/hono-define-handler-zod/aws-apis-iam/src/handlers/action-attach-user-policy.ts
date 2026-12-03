import { Hono } from 'hono'
import { getActionAttachUserPolicyHandler, postActionAttachUserPolicyHandler } from '../routes'

export const actionAttachUserPolicyHandler = new Hono()
  .get(
    '/#Action=AttachUserPolicy',
    getActionAttachUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachUserPolicy',
    postActionAttachUserPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
