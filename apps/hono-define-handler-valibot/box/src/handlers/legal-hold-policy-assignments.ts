import { Hono } from 'hono'
import {
  getLegalHoldPolicyAssignmentsHandler,
  postLegalHoldPolicyAssignmentsHandler,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler,
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldHandler,
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldHandler,
} from '../routes'

export const legalHoldPolicyAssignmentsHandler = new Hono()
  .get(
    '/legal_hold_policy_assignments',
    getLegalHoldPolicyAssignmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legal_hold_policy_assignments',
    postLegalHoldPolicyAssignmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id',
    deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold',
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHoldHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold',
    getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHoldHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
