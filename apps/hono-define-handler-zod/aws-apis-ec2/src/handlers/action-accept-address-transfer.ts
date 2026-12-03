import { Hono } from 'hono'
import {
  getActionAcceptAddressTransferHandler,
  postActionAcceptAddressTransferHandler,
} from '../routes'

export const actionAcceptAddressTransferHandler = new Hono()
  .get(
    '/#Action=AcceptAddressTransfer',
    getActionAcceptAddressTransferHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AcceptAddressTransfer',
    postActionAcceptAddressTransferHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
