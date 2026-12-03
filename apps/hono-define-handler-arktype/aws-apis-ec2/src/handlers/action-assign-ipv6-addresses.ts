import { Hono } from 'hono'
import {
  getActionAssignIpv6AddressesHandler,
  postActionAssignIpv6AddressesHandler,
} from '../routes'

export const actionAssignIpv6AddressesHandler = new Hono()
  .get(
    '/#Action=AssignIpv6Addresses',
    getActionAssignIpv6AddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssignIpv6Addresses',
    postActionAssignIpv6AddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
