import { Hono } from 'hono'
import {
  getActionDisassociateNatGatewayAddressHandler,
  postActionDisassociateNatGatewayAddressHandler,
} from '../routes'

export const actionDisassociateNatGatewayAddressHandler = new Hono()
  .get(
    '/#Action=DisassociateNatGatewayAddress',
    getActionDisassociateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateNatGatewayAddress',
    postActionDisassociateNatGatewayAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
