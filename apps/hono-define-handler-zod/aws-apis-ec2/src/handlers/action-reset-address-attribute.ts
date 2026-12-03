import { Hono } from 'hono'
import {
  getActionResetAddressAttributeHandler,
  postActionResetAddressAttributeHandler,
} from '../routes'

export const actionResetAddressAttributeHandler = new Hono()
  .get(
    '/#Action=ResetAddressAttribute',
    getActionResetAddressAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetAddressAttribute',
    postActionResetAddressAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
