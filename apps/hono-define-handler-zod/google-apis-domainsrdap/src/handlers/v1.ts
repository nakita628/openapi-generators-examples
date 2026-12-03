import { Hono } from 'hono'
import {
  getV1AutnumAutnumIdHandler,
  getV1DomainDomainNameHandler,
  getV1DomainsHandler,
  getV1EntitiesHandler,
  getV1EntityEntityIdHandler,
  getV1HelpHandler,
  getV1IpHandler,
  getV1IpIpIdIpId1Handler,
  getV1NameserverNameserverIdHandler,
  getV1NameserversHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/autnum/:autnumId',
    getV1AutnumAutnumIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domain/:domainName',
    getV1DomainDomainNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/domains',
    getV1DomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/entities',
    getV1EntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/entity/:entityId',
    getV1EntityEntityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/help',
    getV1HelpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ip',
    getV1IpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ip/:ipId/:ipId1',
    getV1IpIpIdIpId1Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/nameserver/:nameserverId',
    getV1NameserverNameserverIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/nameservers',
    getV1NameserversHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
