import { Hono } from 'hono'
import {
  getActionCreateTransitGatewayPrefixListReferenceHandler,
  postActionCreateTransitGatewayPrefixListReferenceHandler,
} from '../routes'

export const actionCreateTransitGatewayPrefixListReferenceHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayPrefixListReference',
    getActionCreateTransitGatewayPrefixListReferenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTransitGatewayPrefixListReference',
    postActionCreateTransitGatewayPrefixListReferenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
