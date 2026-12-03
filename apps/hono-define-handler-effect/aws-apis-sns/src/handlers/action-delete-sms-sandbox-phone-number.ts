import { Hono } from 'hono'
import {
  getActionDeleteSMSSandboxPhoneNumberHandler,
  postActionDeleteSMSSandboxPhoneNumberHandler,
} from '../routes'

export const actionDeleteSmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=DeleteSMSSandboxPhoneNumber',
    getActionDeleteSMSSandboxPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSMSSandboxPhoneNumber',
    postActionDeleteSMSSandboxPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
