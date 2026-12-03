import { Hono } from 'hono'
import {
  getSchemasHandler,
  postSchemasHandler,
  getSchemasFullNameHandler,
  deleteSchemasFullNameHandler,
  patchSchemasFullNameHandler,
} from '../routes'

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    getSchemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schemas',
    postSchemasHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schemas/:full_name',
    getSchemasFullNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schemas/:full_name',
    deleteSchemasFullNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/schemas/:full_name',
    patchSchemasFullNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
