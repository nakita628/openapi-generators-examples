import { Hono } from 'hono'
import { getActionModifyVpcAttributeHandler, postActionModifyVpcAttributeHandler } from '../routes'

export const actionModifyVpcAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyVpcAttribute',
    getActionModifyVpcAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcAttribute',
    postActionModifyVpcAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
