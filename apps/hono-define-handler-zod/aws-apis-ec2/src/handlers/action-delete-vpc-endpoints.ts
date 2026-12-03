import { Hono } from 'hono'
import { getActionDeleteVpcEndpointsHandler, postActionDeleteVpcEndpointsHandler } from '../routes'

export const actionDeleteVpcEndpointsHandler = new Hono()
  .get(
    '/#Action=DeleteVpcEndpoints',
    getActionDeleteVpcEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpcEndpoints',
    postActionDeleteVpcEndpointsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
