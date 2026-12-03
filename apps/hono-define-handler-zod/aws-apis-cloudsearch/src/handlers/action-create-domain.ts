import { Hono } from 'hono'
import { getActionCreateDomainHandler, postActionCreateDomainHandler } from '../routes'

export const actionCreateDomainHandler = new Hono()
  .get(
    '/#Action=CreateDomain',
    getActionCreateDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDomain',
    postActionCreateDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
