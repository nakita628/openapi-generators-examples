import { Hono } from 'hono'
import {
  getActionDisassociateTransitGatewayPolicyTableHandler,
  postActionDisassociateTransitGatewayPolicyTableHandler,
} from '../routes'

export const actionDisassociateTransitGatewayPolicyTableHandler = new Hono()
  .get(
    '/#Action=DisassociateTransitGatewayPolicyTable',
    getActionDisassociateTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateTransitGatewayPolicyTable',
    postActionDisassociateTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
