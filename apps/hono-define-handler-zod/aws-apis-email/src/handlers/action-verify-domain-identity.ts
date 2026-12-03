import { Hono } from 'hono'
import {
  getActionVerifyDomainIdentityHandler,
  postActionVerifyDomainIdentityHandler,
} from '../routes'

export const actionVerifyDomainIdentityHandler = new Hono()
  .get(
    '/#Action=VerifyDomainIdentity',
    getActionVerifyDomainIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=VerifyDomainIdentity',
    postActionVerifyDomainIdentityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
