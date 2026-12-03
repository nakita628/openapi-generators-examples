import { Hono } from 'hono'
import {
  getActionAssociateTransitGatewayPolicyTableHandler,
  postActionAssociateTransitGatewayPolicyTableHandler,
} from '../routes'

export const actionAssociateTransitGatewayPolicyTableHandler = new Hono()
  .get(
    '/#Action=AssociateTransitGatewayPolicyTable',
    getActionAssociateTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateTransitGatewayPolicyTable',
    postActionAssociateTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
