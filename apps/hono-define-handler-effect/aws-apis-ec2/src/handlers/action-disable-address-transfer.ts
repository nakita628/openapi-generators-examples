import { Hono } from 'hono'
import {
  getActionDisableAddressTransferHandler,
  postActionDisableAddressTransferHandler,
} from '../routes'

export const actionDisableAddressTransferHandler = new Hono()
  .get(
    '/#Action=DisableAddressTransfer',
    getActionDisableAddressTransferHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableAddressTransfer',
    postActionDisableAddressTransferHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
