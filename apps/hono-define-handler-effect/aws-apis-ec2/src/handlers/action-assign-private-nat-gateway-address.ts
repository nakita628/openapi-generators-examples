import { Hono } from 'hono'
import {
  getActionAssignPrivateNatGatewayAddressHandler,
  postActionAssignPrivateNatGatewayAddressHandler,
} from '../routes'

export const actionAssignPrivateNatGatewayAddressHandler = new Hono()
  .get(
    '/#Action=AssignPrivateNatGatewayAddress',
    getActionAssignPrivateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssignPrivateNatGatewayAddress',
    postActionAssignPrivateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
