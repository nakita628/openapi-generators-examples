import { Hono } from 'hono'
import {
  getActionUnassignPrivateIpAddressesHandler,
  postActionUnassignPrivateIpAddressesHandler,
} from '../routes'

export const actionUnassignPrivateIpAddressesHandler = new Hono()
  .get(
    '/#Action=UnassignPrivateIpAddresses',
    getActionUnassignPrivateIpAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UnassignPrivateIpAddresses',
    postActionUnassignPrivateIpAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
