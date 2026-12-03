import { Hono } from 'hono'
import {
  getV4AliasesHandler,
  getV4AliasesIdOrAliasHandler,
  postV4DomainsHandler,
  postV4DomainsBuyHandler,
  getV4DomainsPriceHandler,
  getV4DomainsStatusHandler,
  getV4DomainsDomainRecordsHandler,
} from '../routes'

export const v4Handler = new Hono()
  .get(
    '/v4/aliases',
    getV4AliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/aliases/:idOrAlias',
    getV4AliasesIdOrAliasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/domains',
    postV4DomainsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/domains/buy',
    postV4DomainsBuyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/domains/price',
    getV4DomainsPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/domains/status',
    getV4DomainsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/domains/:domain/records',
    getV4DomainsDomainRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
