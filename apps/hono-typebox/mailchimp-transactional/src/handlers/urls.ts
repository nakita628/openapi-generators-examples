import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  UrlsTrackingDomainsRequestSchema,
} from '../components'

export const urlsHandler = new Hono()
  .post('/urls/tracking-domains', tbValidator('json', UrlsTrackingDomainsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/urls/add-tracking-domain',
    tbValidator('json', UrlsAddTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/check-tracking-domain',
    tbValidator('json', UrlsCheckTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/delete-tracking-domain',
    tbValidator('json', UrlsDeleteTrackingDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
