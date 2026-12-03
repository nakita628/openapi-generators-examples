import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  UrlsTrackingDomainsRequestSchema,
} from '../components'

export const urlsHandler = new Hono()
  .post('/urls/tracking-domains', sValidator('json', UrlsTrackingDomainsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/urls/add-tracking-domain',
    sValidator('json', UrlsAddTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/check-tracking-domain',
    sValidator('json', UrlsCheckTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/delete-tracking-domain',
    sValidator('json', UrlsDeleteTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
