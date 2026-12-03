import { Hono } from 'hono'
import {
  getActionDeleteServiceSpecificCredentialHandler,
  postActionDeleteServiceSpecificCredentialHandler,
} from '../routes'

export const actionDeleteServiceSpecificCredentialHandler = new Hono()
  .get(
    '/#Action=DeleteServiceSpecificCredential',
    getActionDeleteServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteServiceSpecificCredential',
    postActionDeleteServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
