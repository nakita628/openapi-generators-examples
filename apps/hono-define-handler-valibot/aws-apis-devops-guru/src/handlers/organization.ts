import { Hono } from 'hono'
import {
  postOrganizationHealthHandler,
  postOrganizationOverviewHandler,
  postOrganizationHealthResourceCollectionHandler,
  postOrganizationInsightsHandler,
  postOrganizationInsightsSearchHandler,
} from '../routes'

export const organizationHandler = new Hono()
  .post(
    '/organization/health',
    postOrganizationHealthHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/overview',
    postOrganizationOverviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/health/resource-collection',
    postOrganizationHealthResourceCollectionHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/insights',
    postOrganizationInsightsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/insights/search',
    postOrganizationInsightsSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
