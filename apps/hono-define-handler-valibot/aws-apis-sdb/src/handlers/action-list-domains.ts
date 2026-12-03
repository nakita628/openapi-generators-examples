import { Hono } from 'hono'
import { getActionListDomainsHandler, postActionListDomainsHandler } from '../routes'

export const actionListDomainsHandler = new Hono()
  .get(
    '/#Action=ListDomains',
    getActionListDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListDomains',
    postActionListDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
