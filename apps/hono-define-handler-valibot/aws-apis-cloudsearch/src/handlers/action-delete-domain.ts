import { Hono } from 'hono'
import { getActionDeleteDomainHandler, postActionDeleteDomainHandler } from '../routes'

export const actionDeleteDomainHandler = new Hono()
  .get(
    '/#Action=DeleteDomain',
    getActionDeleteDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDomain',
    postActionDeleteDomainHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
