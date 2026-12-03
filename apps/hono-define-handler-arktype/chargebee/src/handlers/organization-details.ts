import { Hono } from 'hono'
import {
  getOrganizationDetailsHandler,
  postOrganizationDetailsHandler,
  getOrganizationDetailsOrganizationDetailIdHandler,
} from '../routes'

export const organizationDetailsHandler = new Hono()
  .get(
    '/organization_details',
    getOrganizationDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization_details',
    postOrganizationDetailsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization_details/:organization-detail-id',
    getOrganizationDetailsOrganizationDetailIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
