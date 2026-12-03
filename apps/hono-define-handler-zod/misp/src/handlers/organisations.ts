import { Hono } from 'hono'
import { getOrganisationsHandler, getOrganisationsViewOrganisationIdHandler } from '../routes'

export const organisationsHandler = new Hono()
  .get(
    '/organisations',
    getOrganisationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/view/:organisationId',
    getOrganisationsViewOrganisationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
