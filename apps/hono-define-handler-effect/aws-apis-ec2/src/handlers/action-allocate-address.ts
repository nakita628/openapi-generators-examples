import { Hono } from 'hono'
import { getActionAllocateAddressHandler, postActionAllocateAddressHandler } from '../routes'

export const actionAllocateAddressHandler = new Hono()
  .get(
    '/#Action=AllocateAddress',
    getActionAllocateAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AllocateAddress',
    postActionAllocateAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
