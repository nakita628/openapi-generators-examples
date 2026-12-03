import { Hono } from 'hono'
import {
  getDomainsHandler,
  postDomainsHandler,
  getDomainsVerifyDomainHandler,
  postDomainsVerifyDomainHandler,
  deleteDomainsDomainHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    getDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains',
    postDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/verify/:domain',
    getDomainsVerifyDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/verify/:domain',
    postDomainsVerifyDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:domain',
    deleteDomainsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
