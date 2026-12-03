import { Hono } from 'hono'
import {
  getDomainsDomainIdHandler,
  deleteDomainsDomainIdHandler,
  getDomainsHandler,
  postDomainsHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain_id',
    getDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:domain_id',
    deleteDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains',
    getDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains',
    postDomainsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
