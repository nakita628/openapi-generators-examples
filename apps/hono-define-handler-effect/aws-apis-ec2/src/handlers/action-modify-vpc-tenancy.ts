import { Hono } from 'hono'
import { getActionModifyVpcTenancyHandler, postActionModifyVpcTenancyHandler } from '../routes'

export const actionModifyVpcTenancyHandler = new Hono()
  .get(
    '/#Action=ModifyVpcTenancy',
    getActionModifyVpcTenancyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcTenancy',
    postActionModifyVpcTenancyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
