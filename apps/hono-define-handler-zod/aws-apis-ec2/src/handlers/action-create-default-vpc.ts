import { Hono } from 'hono'
import { getActionCreateDefaultVpcHandler, postActionCreateDefaultVpcHandler } from '../routes'

export const actionCreateDefaultVpcHandler = new Hono()
  .get(
    '/#Action=CreateDefaultVpc',
    getActionCreateDefaultVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDefaultVpc',
    postActionCreateDefaultVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
