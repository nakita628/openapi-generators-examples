import { Hono } from 'hono'
import { getActionCreateNatGatewayHandler, postActionCreateNatGatewayHandler } from '../routes'

export const actionCreateNatGatewayHandler = new Hono()
  .get(
    '/#Action=CreateNatGateway',
    getActionCreateNatGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateNatGateway',
    postActionCreateNatGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
