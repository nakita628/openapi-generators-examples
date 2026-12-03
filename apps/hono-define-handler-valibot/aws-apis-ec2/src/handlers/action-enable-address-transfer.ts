import { Hono } from 'hono'
import {
  getActionEnableAddressTransferHandler,
  postActionEnableAddressTransferHandler,
} from '../routes'

export const actionEnableAddressTransferHandler = new Hono()
  .get(
    '/#Action=EnableAddressTransfer',
    getActionEnableAddressTransferHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableAddressTransfer',
    postActionEnableAddressTransferHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
