import { Hono } from 'hono'
import { getActionCreateVpcHandler, postActionCreateVpcHandler } from '../routes'

export const actionCreateVpcHandler = new Hono()
  .get(
    '/#Action=CreateVpc',
    getActionCreateVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpc',
    postActionCreateVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
