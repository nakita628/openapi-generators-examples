import { Hono } from 'hono'
import { getActionAttachRolePolicyHandler, postActionAttachRolePolicyHandler } from '../routes'

export const actionAttachRolePolicyHandler = new Hono()
  .get(
    '/#Action=AttachRolePolicy',
    getActionAttachRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachRolePolicy',
    postActionAttachRolePolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
