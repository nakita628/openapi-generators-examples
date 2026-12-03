import { Hono } from 'hono'
import {
  getActionListSMSSandboxPhoneNumbersHandler,
  postActionListSMSSandboxPhoneNumbersHandler,
} from '../routes'

export const actionListSmsSandboxPhoneNumbersHandler = new Hono()
  .get(
    '/#Action=ListSMSSandboxPhoneNumbers',
    getActionListSMSSandboxPhoneNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSMSSandboxPhoneNumbers',
    postActionListSMSSandboxPhoneNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
