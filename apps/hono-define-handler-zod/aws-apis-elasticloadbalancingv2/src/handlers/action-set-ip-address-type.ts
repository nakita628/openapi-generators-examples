import { Hono } from 'hono'
import { getActionSetIpAddressTypeHandler, postActionSetIpAddressTypeHandler } from '../routes'

export const actionSetIpAddressTypeHandler = new Hono()
  .get(
    '/#Action=SetIpAddressType',
    getActionSetIpAddressTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetIpAddressType',
    postActionSetIpAddressTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
