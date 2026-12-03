import { Hono } from 'hono'
import {
  getRolesAccountKindIdentifierHandler,
  postRolesAccountKindIdentifierHandler,
  deleteRolesAccountKindIdentifierHandler,
} from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles/:account/:kind/:identifier',
    getRolesAccountKindIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles/:account/:kind/:identifier',
    postRolesAccountKindIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:account/:kind/:identifier',
    deleteRolesAccountKindIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
