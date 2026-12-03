import { Hono } from 'hono'
import {
  postUrlsTrackingDomainsHandler,
  postUrlsAddTrackingDomainHandler,
  postUrlsCheckTrackingDomainHandler,
  postUrlsDeleteTrackingDomainHandler,
} from '../routes'

export const urlsHandler = new Hono()
  .post(
    '/urls/tracking-domains',
    postUrlsTrackingDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/urls/add-tracking-domain',
    postUrlsAddTrackingDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/urls/check-tracking-domain',
    postUrlsCheckTrackingDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/urls/delete-tracking-domain',
    postUrlsDeleteTrackingDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
