import { Hono } from 'hono'
import { getActionModifyVpcEndpointHandler, postActionModifyVpcEndpointHandler } from '../routes'

export const actionModifyVpcEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyVpcEndpoint',
    getActionModifyVpcEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpcEndpoint',
    postActionModifyVpcEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
