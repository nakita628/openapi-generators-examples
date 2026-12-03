import { Hono } from 'hono'
import {
  getCrmObjectLibrary202609EnablementHandler,
  getCrmObjectLibrary202609EnablementObjectTypeIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/object-library/2026-09/enablement',
    getCrmObjectLibrary202609EnablementHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/object-library/2026-09/enablement/:objectTypeId',
    getCrmObjectLibrary202609EnablementObjectTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
