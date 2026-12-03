import { Hono } from 'hono'
import {
  putAdminRelationTuplesHandler,
  deleteAdminRelationTuplesHandler,
  patchAdminRelationTuplesHandler,
} from '../routes'

export const adminHandler = new Hono()
  .put(
    '/admin/relation-tuples',
    putAdminRelationTuplesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/relation-tuples',
    deleteAdminRelationTuplesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/relation-tuples',
    patchAdminRelationTuplesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
