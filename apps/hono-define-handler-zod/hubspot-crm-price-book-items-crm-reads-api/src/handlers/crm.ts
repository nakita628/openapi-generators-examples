import { Hono } from 'hono'
import {
  getCrmObjects202609ObjectTypeHandler,
  postCrmObjects202609ObjectTypeBatchReadHandler,
  getCrmObjects202609ObjectTypeObjectIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/objects/2026-09/:objectType',
    getCrmObjects202609ObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/objects/2026-09/:objectType/batch/read',
    postCrmObjects202609ObjectTypeBatchReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/objects/2026-09/:objectType/:objectId',
    getCrmObjects202609ObjectTypeObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
