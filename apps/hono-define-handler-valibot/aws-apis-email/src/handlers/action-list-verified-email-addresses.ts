import { Hono } from 'hono'
import {
  getActionListVerifiedEmailAddressesHandler,
  postActionListVerifiedEmailAddressesHandler,
} from '../routes'

export const actionListVerifiedEmailAddressesHandler = new Hono()
  .get(
    '/#Action=ListVerifiedEmailAddresses',
    getActionListVerifiedEmailAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListVerifiedEmailAddresses',
    postActionListVerifiedEmailAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
