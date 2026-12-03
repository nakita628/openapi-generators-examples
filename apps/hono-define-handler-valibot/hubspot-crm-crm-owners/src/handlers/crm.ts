import { Hono } from 'hono'
import { getCrmOwners202609Handler, getCrmOwners202609OwnerIdHandler } from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/owners/2026-09',
    getCrmOwners202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/owners/2026-09/:ownerId',
    getCrmOwners202609OwnerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
