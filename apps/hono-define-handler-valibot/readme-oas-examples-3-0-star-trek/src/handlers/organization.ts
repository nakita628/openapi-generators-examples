import { Hono } from 'hono'
import {
  getOrganizationHandler,
  getOrganizationSearchHandler,
  postOrganizationSearchHandler,
} from '../routes'

export const organizationHandler = new Hono()
  .get(
    '/organization',
    getOrganizationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/search',
    getOrganizationSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/search',
    postOrganizationSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
