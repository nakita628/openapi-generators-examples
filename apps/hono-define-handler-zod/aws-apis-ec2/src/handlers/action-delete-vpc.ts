import { Hono } from 'hono'
import { getActionDeleteVpcHandler, postActionDeleteVpcHandler } from '../routes'

export const actionDeleteVpcHandler = new Hono()
  .get(
    '/#Action=DeleteVpc',
    getActionDeleteVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpc',
    postActionDeleteVpcHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
