import { Hono } from 'hono'
import {
  getStoragePolicyAssignmentsHandler,
  postStoragePolicyAssignmentsHandler,
  getStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler,
  putStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler,
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler,
} from '../routes'

export const storagePolicyAssignmentsHandler = new Hono()
  .get(
    '/storage_policy_assignments',
    getStoragePolicyAssignmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/storage_policy_assignments',
    postStoragePolicyAssignmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    getStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    putStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/storage_policy_assignments/:storage_policy_assignment_id',
    deleteStoragePolicyAssignmentsStoragePolicyAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
