import { Hono } from 'hono'
import {
  getActionCreateSMSSandboxPhoneNumberHandler,
  postActionCreateSMSSandboxPhoneNumberHandler,
} from '../routes'

export const actionCreateSmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=CreateSMSSandboxPhoneNumber',
    getActionCreateSMSSandboxPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSMSSandboxPhoneNumber',
    postActionCreateSMSSandboxPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
