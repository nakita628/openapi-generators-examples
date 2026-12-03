import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayPolicyTableHandler,
  postActionDeleteTransitGatewayPolicyTableHandler,
} from '../routes'

export const actionDeleteTransitGatewayPolicyTableHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayPolicyTable',
    getActionDeleteTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayPolicyTable',
    postActionDeleteTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
