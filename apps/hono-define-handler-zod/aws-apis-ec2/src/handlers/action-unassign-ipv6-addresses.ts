import { Hono } from 'hono'
import {
  getActionUnassignIpv6AddressesHandler,
  postActionUnassignIpv6AddressesHandler,
} from '../routes'

export const actionUnassignIpv6AddressesHandler = new Hono()
  .get(
    '/#Action=UnassignIpv6Addresses',
    getActionUnassignIpv6AddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UnassignIpv6Addresses',
    postActionUnassignIpv6AddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
