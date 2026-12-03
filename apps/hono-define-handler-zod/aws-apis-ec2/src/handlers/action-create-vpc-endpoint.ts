import { Hono } from 'hono'
import { getActionCreateVpcEndpointHandler, postActionCreateVpcEndpointHandler } from '../routes'

export const actionCreateVpcEndpointHandler = new Hono()
  .get(
    '/#Action=CreateVpcEndpoint',
    getActionCreateVpcEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpcEndpoint',
    postActionCreateVpcEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
