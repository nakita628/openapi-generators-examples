import { Hono } from 'hono'
import {
  postWhitelabelDnsEmailHandler,
  getWhitelabelDomainsHandler,
  postWhitelabelDomainsHandler,
  getWhitelabelDomainsDefaultHandler,
  getWhitelabelDomainsSubuserHandler,
  deleteWhitelabelDomainsSubuserHandler,
  getWhitelabelDomainsDomainIdHandler,
  deleteWhitelabelDomainsDomainIdHandler,
  patchWhitelabelDomainsDomainIdHandler,
  postWhitelabelDomainsDomainIdSubuserHandler,
  postWhitelabelDomainsIdIpsHandler,
  deleteWhitelabelDomainsIdIpsIpHandler,
  postWhitelabelDomainsIdValidateHandler,
  getWhitelabelIpsHandler,
  postWhitelabelIpsHandler,
  getWhitelabelIpsIdHandler,
  deleteWhitelabelIpsIdHandler,
  postWhitelabelIpsIdValidateHandler,
  getWhitelabelLinksHandler,
  postWhitelabelLinksHandler,
  getWhitelabelLinksDefaultHandler,
  getWhitelabelLinksSubuserHandler,
  deleteWhitelabelLinksSubuserHandler,
  getWhitelabelLinksIdHandler,
  deleteWhitelabelLinksIdHandler,
  patchWhitelabelLinksIdHandler,
  postWhitelabelLinksIdValidateHandler,
  postWhitelabelLinksLinkIdSubuserHandler,
} from '../routes'

export const whitelabelHandler = new Hono()
  .post(
    '/whitelabel/dns/email',
    postWhitelabelDnsEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/domains',
    getWhitelabelDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/domains',
    postWhitelabelDomainsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/domains/default',
    getWhitelabelDomainsDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/domains/subuser',
    getWhitelabelDomainsSubuserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whitelabel/domains/subuser',
    deleteWhitelabelDomainsSubuserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/domains/:domain_id',
    getWhitelabelDomainsDomainIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whitelabel/domains/:domain_id',
    deleteWhitelabelDomainsDomainIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/whitelabel/domains/:domain_id',
    patchWhitelabelDomainsDomainIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/domains/:domain_id/subuser',
    postWhitelabelDomainsDomainIdSubuserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/domains/:id/ips',
    postWhitelabelDomainsIdIpsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whitelabel/domains/:id/ips/:ip',
    deleteWhitelabelDomainsIdIpsIpHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/domains/:id/validate',
    postWhitelabelDomainsIdValidateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/ips',
    getWhitelabelIpsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/ips',
    postWhitelabelIpsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/ips/:id',
    getWhitelabelIpsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whitelabel/ips/:id',
    deleteWhitelabelIpsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/ips/:id/validate',
    postWhitelabelIpsIdValidateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/links',
    getWhitelabelLinksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/links',
    postWhitelabelLinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/links/default',
    getWhitelabelLinksDefaultHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/links/subuser',
    getWhitelabelLinksSubuserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whitelabel/links/subuser',
    deleteWhitelabelLinksSubuserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whitelabel/links/:id',
    getWhitelabelLinksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whitelabel/links/:id',
    deleteWhitelabelLinksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/whitelabel/links/:id',
    patchWhitelabelLinksIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/links/:id/validate',
    postWhitelabelLinksIdValidateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whitelabel/links/:link_id/subuser',
    postWhitelabelLinksLinkIdSubuserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
