import { Hono } from 'hono'
import {
  getDomainsHandler,
  postDomainsRegistrationsHandler,
  postDomainsTransfersHandler,
  getDomainsDomainNameHandler,
  putDomainsDomainNameNameserversHandler,
  putDomainsDomainNameRenewHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    getDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/registrations',
    postDomainsRegistrationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/transfers',
    postDomainsTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:domainName',
    getDomainsDomainNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:domainName/nameservers',
    putDomainsDomainNameNameserversHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/domains/:domainName/renew',
    putDomainsDomainNameRenewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
