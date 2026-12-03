import { Hono } from 'hono'
import {
  getActionVerifySMSSandboxPhoneNumberHandler,
  postActionVerifySMSSandboxPhoneNumberHandler,
} from '../routes'

export const actionVerifySmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=VerifySMSSandboxPhoneNumber',
    getActionVerifySMSSandboxPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=VerifySMSSandboxPhoneNumber',
    postActionVerifySMSSandboxPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
