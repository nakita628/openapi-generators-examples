import { Hono } from 'hono'
import {
  getAttributeGroupsHandler,
  postAttributeGroupsHandler,
  getAttributeGroupsAttributeGroupHandler,
  deleteAttributeGroupsAttributeGroupHandler,
  patchAttributeGroupsAttributeGroupHandler,
} from '../routes'

export const attributeGroupsHandler = new Hono()
  .get(
    '/attribute-groups',
    getAttributeGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attribute-groups',
    postAttributeGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attribute-groups/:attributeGroup',
    getAttributeGroupsAttributeGroupHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attribute-groups/:attributeGroup',
    deleteAttributeGroupsAttributeGroupHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/attribute-groups/:attributeGroup',
    patchAttributeGroupsAttributeGroupHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
