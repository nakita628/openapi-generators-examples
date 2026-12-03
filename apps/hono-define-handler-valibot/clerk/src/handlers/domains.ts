import { Hono } from 'hono'
import {
  getDomainsHandler,
  postDomainsHandler,
  deleteDomainsDomainIdHandler,
  patchDomainsDomainIdHandler,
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
  .delete(
    '/domains/:domain_id',
    deleteDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/domains/:domain_id',
    patchDomainsDomainIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
