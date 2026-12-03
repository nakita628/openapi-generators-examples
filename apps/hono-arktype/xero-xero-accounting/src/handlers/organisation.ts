import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organisationHandler = new Hono()
  .get('/Organisation', sValidator('header', type({ 'xero-tenant-id': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Organisation/Actions',
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Organisation/:OrganisationID/CISSettings',
    sValidator('param', type({ OrganisationID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
