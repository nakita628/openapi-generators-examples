import { Hono } from 'hono'
import {
  getActionCreateServiceSpecificCredentialHandler,
  postActionCreateServiceSpecificCredentialHandler,
} from '../routes'

export const actionCreateServiceSpecificCredentialHandler = new Hono()
  .get(
    '/#Action=CreateServiceSpecificCredential',
    getActionCreateServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateServiceSpecificCredential',
    postActionCreateServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
