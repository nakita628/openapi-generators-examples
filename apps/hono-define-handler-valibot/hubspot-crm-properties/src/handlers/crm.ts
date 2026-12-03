import { Hono } from 'hono'
import {
  getCrmProperties202609ObjectTypeHandler,
  postCrmProperties202609ObjectTypeHandler,
  postCrmProperties202609ObjectTypeBatchArchiveHandler,
  postCrmProperties202609ObjectTypeBatchCreateHandler,
  postCrmProperties202609ObjectTypeBatchReadHandler,
  getCrmProperties202609ObjectTypeGroupsHandler,
  postCrmProperties202609ObjectTypeGroupsHandler,
  getCrmProperties202609ObjectTypeGroupsGroupNameHandler,
  deleteCrmProperties202609ObjectTypeGroupsGroupNameHandler,
  patchCrmProperties202609ObjectTypeGroupsGroupNameHandler,
  getCrmProperties202609ObjectTypePropertyNameHandler,
  deleteCrmProperties202609ObjectTypePropertyNameHandler,
  patchCrmProperties202609ObjectTypePropertyNameHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/properties/2026-09/:objectType',
    getCrmProperties202609ObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/properties/2026-09/:objectType',
    postCrmProperties202609ObjectTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/archive',
    postCrmProperties202609ObjectTypeBatchArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/create',
    postCrmProperties202609ObjectTypeBatchCreateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/properties/2026-09/:objectType/batch/read',
    postCrmProperties202609ObjectTypeBatchReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups',
    getCrmProperties202609ObjectTypeGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/properties/2026-09/:objectType/groups',
    postCrmProperties202609ObjectTypeGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    getCrmProperties202609ObjectTypeGroupsGroupNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    deleteCrmProperties202609ObjectTypeGroupsGroupNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/properties/2026-09/:objectType/groups/:groupName',
    patchCrmProperties202609ObjectTypeGroupsGroupNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/properties/2026-09/:objectType/:propertyName',
    getCrmProperties202609ObjectTypePropertyNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/properties/2026-09/:objectType/:propertyName',
    deleteCrmProperties202609ObjectTypePropertyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/properties/2026-09/:objectType/:propertyName',
    patchCrmProperties202609ObjectTypePropertyNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
