import { Hono } from 'hono'
import {
  getActionGetTransitGatewayPolicyTableAssociationsHandler,
  postActionGetTransitGatewayPolicyTableAssociationsHandler,
} from '../routes'

export const actionGetTransitGatewayPolicyTableAssociationsHandler = new Hono()
  .get(
    '/#Action=GetTransitGatewayPolicyTableAssociations',
    getActionGetTransitGatewayPolicyTableAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTransitGatewayPolicyTableAssociations',
    postActionGetTransitGatewayPolicyTableAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
