import { Hono } from 'hono'
import { postRolesAssignHandler, postRolesUnassignHandler } from '../routes'

export const rolesHandler = new Hono()
  .post(
    '/roles/assign',
    postRolesAssignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles/unassign',
    postRolesUnassignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
