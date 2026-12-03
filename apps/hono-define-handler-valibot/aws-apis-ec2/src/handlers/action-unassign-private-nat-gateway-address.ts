import { Hono } from 'hono'
import {
  getActionUnassignPrivateNatGatewayAddressHandler,
  postActionUnassignPrivateNatGatewayAddressHandler,
} from '../routes'

export const actionUnassignPrivateNatGatewayAddressHandler = new Hono()
  .get(
    '/#Action=UnassignPrivateNatGatewayAddress',
    getActionUnassignPrivateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UnassignPrivateNatGatewayAddress',
    postActionUnassignPrivateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
