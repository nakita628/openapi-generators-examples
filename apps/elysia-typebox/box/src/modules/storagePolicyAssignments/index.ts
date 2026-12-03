import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  StoragePolicyMiniSchema,
  StoragePolicyAssignmentSchema,
  StoragePolicyAssignmentsSchema,
} from '../../components/schemas'
import { StoragePolicyAssignmentsModel } from './model'

export const storagePolicyAssignments = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    StoragePolicyMini: StoragePolicyMiniSchema,
    StoragePolicyAssignment: StoragePolicyAssignmentSchema,
    StoragePolicyAssignments: StoragePolicyAssignmentsSchema,
  })
  .get('/storage_policy_assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoragePolicyAssignmentsModel.get_storage_policy_assignmentsQuery,
    response: { 200: 'StoragePolicyAssignments', default: 'ClientError' },
    detail: {
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'List storage policy assignments',
      description: 'Fetches all the storage policy assignment for an enterprise or user.',
      operationId: 'get_storage_policy_assignments',
    },
  })
  .post('/storage_policy_assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: StoragePolicyAssignmentsModel.post_storage_policy_assignmentsBody,
    response: { 200: 'StoragePolicyAssignment', default: 'ClientError' },
    detail: {
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Assign storage policy',
      description: 'Creates a storage policy assignment for an enterprise or user.',
      operationId: 'post_storage_policy_assignments',
    },
  })
  .get('/storage_policy_assignments/:storage_policy_assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoragePolicyAssignmentsModel.get_storage_policy_assignments_idParams,
    response: { 200: 'StoragePolicyAssignment', default: 'ClientError' },
    detail: {
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Get storage policy assignment',
      description: 'Fetches a specific storage policy assignment.',
      operationId: 'get_storage_policy_assignments_id',
    },
  })
  .put('/storage_policy_assignments/:storage_policy_assignment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StoragePolicyAssignmentsModel.put_storage_policy_assignments_idParams,
    body: StoragePolicyAssignmentsModel.put_storage_policy_assignments_idBody,
    response: { 200: 'StoragePolicyAssignment', default: 'ClientError' },
    detail: {
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Update storage policy assignment',
      description: 'Updates a specific storage policy assignment.',
      operationId: 'put_storage_policy_assignments_id',
    },
  })
  .delete('/storage_policy_assignments/:storage_policy_assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StoragePolicyAssignmentsModel.delete_storage_policy_assignments_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Unassign storage policy',
      description:
        "Delete a storage policy assignment.\n\nDeleting a storage policy assignment on a user\nwill have the user inherit the enterprise's default\nstorage policy.\n\nThere is a rate limit for calling this endpoint of only\ntwice per user in a 24 hour time frame.",
      operationId: 'delete_storage_policy_assignments_id',
    },
  })
