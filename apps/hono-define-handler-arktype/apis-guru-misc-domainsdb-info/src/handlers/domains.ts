import { Hono } from 'hono'
import {
  getDomainsSearchHandler,
  getDomainsTldZoneIdHandler,
  getDomainsTldZoneIdDownloadHandler,
  getDomainsTldZoneIdSearchHandler,
  getDomainsUpdatesAddedHandler,
  getDomainsUpdatesAddedDownloadHandler,
  getDomainsUpdatesDeletedHandler,
  getDomainsUpdatesDeletedDownloadHandler,
  getDomainsUpdatesListHandler,
} from '../routes'

export const domainsHandler = new Hono()
  .get(
    '/domains/search',
    getDomainsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/tld/:zone_id',
    getDomainsTldZoneIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/tld/:zone_id/download',
    getDomainsTldZoneIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/tld/:zone_id/search',
    getDomainsTldZoneIdSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/updates/added',
    getDomainsUpdatesAddedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/updates/added/download',
    getDomainsUpdatesAddedDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/updates/deleted',
    getDomainsUpdatesDeletedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/updates/deleted/download',
    getDomainsUpdatesDeletedDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/domains/updates/list',
    getDomainsUpdatesListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
