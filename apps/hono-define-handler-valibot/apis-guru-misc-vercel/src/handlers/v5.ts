import { Hono } from 'hono'
import {
  getV5DomainsHandler,
  getV5DomainsDomainHandler,
  getV5UserTokensHandler,
  getV5UserTokensTokenIdHandler,
} from '../routes'

export const v5Handler = new Hono()
  .get(
    '/v5/domains',
    getV5DomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v5/domains/:domain',
    getV5DomainsDomainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v5/user/tokens',
    getV5UserTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v5/user/tokens/:tokenId',
    getV5UserTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
