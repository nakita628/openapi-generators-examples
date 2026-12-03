import { Hono } from 'hono'
import {
  getActionAssociateNatGatewayAddressHandler,
  postActionAssociateNatGatewayAddressHandler,
} from '../routes'

export const actionAssociateNatGatewayAddressHandler = new Hono()
  .get(
    '/#Action=AssociateNatGatewayAddress',
    getActionAssociateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateNatGatewayAddress',
    postActionAssociateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
