import { Hono } from 'hono'
import {
  getActionDisassociateAddressHandler,
  postActionDisassociateAddressHandler,
} from '../routes'

export const actionDisassociateAddressHandler = new Hono()
  .get(
    '/#Action=DisassociateAddress',
    getActionDisassociateAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateAddress',
    postActionDisassociateAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
