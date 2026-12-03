import { Hono } from 'hono'
import {
  getActionModifyTransitGatewayPrefixListReferenceHandler,
  postActionModifyTransitGatewayPrefixListReferenceHandler,
} from '../routes'

export const actionModifyTransitGatewayPrefixListReferenceHandler = new Hono()
  .get(
    '/#Action=ModifyTransitGatewayPrefixListReference',
    getActionModifyTransitGatewayPrefixListReferenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTransitGatewayPrefixListReference',
    postActionModifyTransitGatewayPrefixListReferenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
