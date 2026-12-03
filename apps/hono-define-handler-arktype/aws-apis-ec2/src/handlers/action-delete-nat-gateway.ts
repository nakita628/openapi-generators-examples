import { Hono } from 'hono'
import { getActionDeleteNatGatewayHandler, postActionDeleteNatGatewayHandler } from '../routes'

export const actionDeleteNatGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteNatGateway',
    getActionDeleteNatGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNatGateway',
    postActionDeleteNatGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
