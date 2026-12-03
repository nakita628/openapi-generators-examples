import { Hono } from 'hono'
import {
  getActionAssignPrivateIpAddressesHandler,
  postActionAssignPrivateIpAddressesHandler,
} from '../routes'

export const actionAssignPrivateIpAddressesHandler = new Hono()
  .get(
    '/#Action=AssignPrivateIpAddresses',
    getActionAssignPrivateIpAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssignPrivateIpAddresses',
    postActionAssignPrivateIpAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
