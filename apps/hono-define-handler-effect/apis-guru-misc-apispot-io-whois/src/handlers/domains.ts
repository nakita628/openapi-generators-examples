import { Hono } from 'hono'
import {
  getDomainsDomainCheckHandler,
  getDomainsDomainRankHandler,
  getDomainsDomainWhoisHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain/check',
    getDomainsDomainCheckHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:domain/rank',
    getDomainsDomainRankHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/:domain/whois',
    getDomainsDomainWhoisHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
