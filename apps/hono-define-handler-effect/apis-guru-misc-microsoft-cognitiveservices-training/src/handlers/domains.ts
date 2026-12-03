import { Hono } from 'hono'
import { getDomainsHandler, getDomainsDomainIdHandler } from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    getDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:domainId',
    getDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
