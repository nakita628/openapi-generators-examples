import { Hono } from 'hono'
import { getActionAssociateAddressHandler, postActionAssociateAddressHandler } from '../routes'

export const actionAssociateAddressHandler = new Hono()
  .get(
    '/#Action=AssociateAddress',
    getActionAssociateAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateAddress',
    postActionAssociateAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
