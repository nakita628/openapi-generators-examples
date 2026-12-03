import { Hono } from 'hono'
import {
  getRoleAssignmentsHandler,
  postRoleAssignmentsHandler,
  getRoleAssignmentsAssignmentIdHandler,
  deleteRoleAssignmentsAssignmentIdHandler,
} from '../routes'

export const roleAssignmentsHandler = new Hono()
  .get(
    '/role-assignments',
    getRoleAssignmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/role-assignments',
    postRoleAssignmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/role-assignments/:assignment_id',
    getRoleAssignmentsAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/role-assignments/:assignment_id',
    deleteRoleAssignmentsAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
