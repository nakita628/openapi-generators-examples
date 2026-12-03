import { Hono } from 'hono'
import { getActionVerifyDomainDkimHandler, postActionVerifyDomainDkimHandler } from '../routes'

export const actionVerifyDomainDkimHandler = new Hono()
  .get(
    '/#Action=VerifyDomainDkim',
    getActionVerifyDomainDkimHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=VerifyDomainDkim',
    postActionVerifyDomainDkimHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
