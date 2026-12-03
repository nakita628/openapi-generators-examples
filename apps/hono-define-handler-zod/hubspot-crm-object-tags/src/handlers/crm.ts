import { Hono } from 'hono'
import {
  getCrmObjectTags202609ObjectTypeIdHandler,
  postCrmObjectTags202609ObjectTypeIdHandler,
  getCrmObjectTags202609ObjectTypeIdTagIdHandler,
  putCrmObjectTags202609ObjectTypeIdTagIdHandler,
  deleteCrmObjectTags202609ObjectTypeIdTagIdHandler,
  patchCrmObjectTags202609ObjectTypeIdTagIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/object-tags/2026-09/:objectTypeId',
    getCrmObjectTags202609ObjectTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/object-tags/2026-09/:objectTypeId',
    postCrmObjectTags202609ObjectTypeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    getCrmObjectTags202609ObjectTypeIdTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    putCrmObjectTags202609ObjectTypeIdTagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    deleteCrmObjectTags202609ObjectTypeIdTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/object-tags/2026-09/:objectTypeId/:tagId',
    patchCrmObjectTags202609ObjectTypeIdTagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
