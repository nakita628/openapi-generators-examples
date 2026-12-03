import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  UrlsAddTrackingDomainRequestSchema,
  UrlsCheckTrackingDomainRequestSchema,
  UrlsDeleteTrackingDomainRequestSchema,
  UrlsTrackingDomainsRequestSchema,
} from '../components'

export const urlsHandler = new Hono()
  .post(
    '/urls/tracking-domains',
    sValidator('json', Schema.toStandardSchemaV1(UrlsTrackingDomainsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/add-tracking-domain',
    sValidator('json', Schema.toStandardSchemaV1(UrlsAddTrackingDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/check-tracking-domain',
    sValidator('json', Schema.toStandardSchemaV1(UrlsCheckTrackingDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/urls/delete-tracking-domain',
    sValidator('json', Schema.toStandardSchemaV1(UrlsDeleteTrackingDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
