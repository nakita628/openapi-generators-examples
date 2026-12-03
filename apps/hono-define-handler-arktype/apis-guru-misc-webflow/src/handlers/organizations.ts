import { Hono } from 'hono'
import {
  getOrganizationsHandler,
  postOrganizationsHandler,
  optionsOrganizationsHandler,
  getOrganizationsOrganizationIdHandler,
  optionsOrganizationsOrganizationIdHandler,
  patchOrganizationsOrganizationIdHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    getOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations',
    postOrganizationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/organizations',
    optionsOrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId',
    getOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/organizations/:organizationId',
    optionsOrganizationsOrganizationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organizationId',
    patchOrganizationsOrganizationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
