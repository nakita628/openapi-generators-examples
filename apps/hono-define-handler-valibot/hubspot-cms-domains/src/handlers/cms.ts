import { Hono } from 'hono'
import { getCmsDomains202609Handler, getCmsDomains202609DomainIdHandler } from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/domains/2026-09',
    getCmsDomains202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/domains/2026-09/:domainId',
    getCmsDomains202609DomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
