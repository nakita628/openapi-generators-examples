import { Hono } from 'hono'
import {
  getActionGetTransitGatewayPolicyTableEntriesHandler,
  postActionGetTransitGatewayPolicyTableEntriesHandler,
} from '../routes'

export const actionGetTransitGatewayPolicyTableEntriesHandler = new Hono()
  .get(
    '/#Action=GetTransitGatewayPolicyTableEntries',
    getActionGetTransitGatewayPolicyTableEntriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTransitGatewayPolicyTableEntries',
    postActionGetTransitGatewayPolicyTableEntriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
