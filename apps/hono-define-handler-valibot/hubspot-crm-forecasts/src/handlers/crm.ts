import { Hono } from 'hono'
import {
  getCrmObjects202609ObjectTypeHandler,
  postCrmObjects202609ObjectTypeSearchHandler,
  getCrmObjects202609ObjectTypeObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/:objectType',
    getCrmObjects202609ObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/search',
    postCrmObjects202609ObjectTypeSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    getCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
