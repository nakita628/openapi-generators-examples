import { Hono } from 'hono'
import {
  getDomainsHandler,
  postDomainsHandler,
  getDomainsDomainIdHandler,
  deleteDomainsDomainIdHandler,
  patchDomainsDomainIdHandler,
  postDomainsDomainIdVerifyHandler,
  postDomainsDomainIdForgeHandler,
  postDomainsClaimHandler,
  getDomainsDomainIdClaimHandler,
  postDomainsDomainIdClaimVerifyHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    getDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains',
    postDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:domain_id',
    getDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/domains/:domain_id',
    deleteDomainsDomainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/domains/:domain_id',
    patchDomainsDomainIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:domain_id/verify',
    postDomainsDomainIdVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:domain_id/forge',
    postDomainsDomainIdForgeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/claim',
    postDomainsClaimHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:domain_id/claim',
    getDomainsDomainIdClaimHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/domains/:domain_id/claim/verify',
    postDomainsDomainIdClaimVerifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
