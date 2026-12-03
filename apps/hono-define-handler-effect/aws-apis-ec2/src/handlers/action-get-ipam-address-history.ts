import { Hono } from 'hono'
import {
  getActionGetIpamAddressHistoryHandler,
  postActionGetIpamAddressHistoryHandler,
} from '../routes'

export const actionGetIpamAddressHistoryHandler = new Hono()
  .get(
    '/#Action=GetIpamAddressHistory',
    getActionGetIpamAddressHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIpamAddressHistory',
    postActionGetIpamAddressHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
