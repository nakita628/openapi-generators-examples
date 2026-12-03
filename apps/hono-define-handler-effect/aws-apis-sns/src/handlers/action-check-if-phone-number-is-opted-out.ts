import { Hono } from 'hono'
import {
  getActionCheckIfPhoneNumberIsOptedOutHandler,
  postActionCheckIfPhoneNumberIsOptedOutHandler,
} from '../routes'

export const actionCheckIfPhoneNumberIsOptedOutHandler = new Hono()
  .get(
    '/#Action=CheckIfPhoneNumberIsOptedOut',
    getActionCheckIfPhoneNumberIsOptedOutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CheckIfPhoneNumberIsOptedOut',
    postActionCheckIfPhoneNumberIsOptedOutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
