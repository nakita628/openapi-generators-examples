import { Hono } from 'hono'
import {
  getActionDeleteTransitGatewayPrefixListReferenceHandler,
  postActionDeleteTransitGatewayPrefixListReferenceHandler,
} from '../routes'

export const actionDeleteTransitGatewayPrefixListReferenceHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayPrefixListReference',
    getActionDeleteTransitGatewayPrefixListReferenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTransitGatewayPrefixListReference',
    postActionDeleteTransitGatewayPrefixListReferenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
