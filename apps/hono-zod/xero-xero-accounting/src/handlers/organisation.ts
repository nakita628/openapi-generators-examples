import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organisationHandler = new Hono()
  .get('/Organisation', sValidator('header', z.object({ 'xero-tenant-id': z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Organisation/Actions',
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Organisation/:OrganisationID/CISSettings',
    sValidator('param', z.object({ OrganisationID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
