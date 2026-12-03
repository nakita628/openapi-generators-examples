import { Hono } from 'hono'
import {
  getSiteHandler,
  patchSiteHandler,
  getSiteApiKeysHandler,
  postSiteApiKeysHandler,
  getSiteDnsRecordsHandler,
  getSiteIpAddressesHandler,
  postSiteTestWebhookHandler,
  getSiteUsageHandler,
} from '../routes'

export const siteHandler = new Hono()
  .get(
    '/site',
    getSiteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/site',
    patchSiteHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/site/api_keys',
    getSiteApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/site/api_keys',
    postSiteApiKeysHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/site/dns_records',
    getSiteDnsRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/site/ip_addresses',
    getSiteIpAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/site/test-webhook',
    postSiteTestWebhookHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/site/usage',
    getSiteUsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
