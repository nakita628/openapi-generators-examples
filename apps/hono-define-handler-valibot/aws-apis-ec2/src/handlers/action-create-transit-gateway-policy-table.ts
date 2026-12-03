import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayPolicyTableHandler,
  postActionCreateTransitGatewayPolicyTableHandler,
} from '../routes'

export const actionCreateTransitGatewayPolicyTableHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayPolicyTable',
    getActionCreateTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayPolicyTable',
    postActionCreateTransitGatewayPolicyTableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
