import { Hono } from 'hono'
import {
  getActionListPhoneNumbersOptedOutHandler,
  postActionListPhoneNumbersOptedOutHandler,
} from '../routes'

export const actionListPhoneNumbersOptedOutHandler = new Hono()
  .get(
    '/#Action=ListPhoneNumbersOptedOut',
    getActionListPhoneNumbersOptedOutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPhoneNumbersOptedOut',
    postActionListPhoneNumbersOptedOutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
