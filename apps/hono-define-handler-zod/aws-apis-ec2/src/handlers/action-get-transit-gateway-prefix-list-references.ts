import { Hono } from 'hono'
import {
  getActionGetTransitGatewayPrefixListReferencesHandler,
  postActionGetTransitGatewayPrefixListReferencesHandler,
} from '../routes'

export const actionGetTransitGatewayPrefixListReferencesHandler = new Hono()
  .get(
    '/#Action=GetTransitGatewayPrefixListReferences',
    getActionGetTransitGatewayPrefixListReferencesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTransitGatewayPrefixListReferences',
    postActionGetTransitGatewayPrefixListReferencesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
