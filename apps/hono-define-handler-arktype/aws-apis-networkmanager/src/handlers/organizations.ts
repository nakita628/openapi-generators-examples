import { Hono } from 'hono'
import {
  getOrganizationsServiceAccessHandler,
  postOrganizationsServiceAccessHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/service-access',
    getOrganizationsServiceAccessHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/service-access',
    postOrganizationsServiceAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
