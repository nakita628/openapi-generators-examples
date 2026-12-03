import { Hono } from 'hono'
import {
  postRetentionPolicyAssignmentsHandler,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler,
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionHandler,
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionHandler,
} from '../routes'

export const retentionPolicyAssignmentsHandler = new Hono()
  .post(
    '/retention_policy_assignments',
    postRetentionPolicyAssignmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/retention_policy_assignments/:retention_policy_assignment_id',
    deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetentionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetentionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
