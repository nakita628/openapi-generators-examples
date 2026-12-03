import { Hono } from 'hono'
import {
  getActionUpdateServiceSpecificCredentialHandler,
  postActionUpdateServiceSpecificCredentialHandler,
} from '../routes'

export const actionUpdateServiceSpecificCredentialHandler = new Hono()
  .get(
    '/#Action=UpdateServiceSpecificCredential',
    getActionUpdateServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateServiceSpecificCredential',
    postActionUpdateServiceSpecificCredentialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
