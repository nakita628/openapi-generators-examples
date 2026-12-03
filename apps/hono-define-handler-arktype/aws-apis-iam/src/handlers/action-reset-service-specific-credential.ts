import { Hono } from 'hono'
import {
  getActionResetServiceSpecificCredentialHandler,
  postActionResetServiceSpecificCredentialHandler,
} from '../routes'

export const actionResetServiceSpecificCredentialHandler = new Hono()
  .get(
    '/#Action=ResetServiceSpecificCredential',
    getActionResetServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetServiceSpecificCredential',
    postActionResetServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
