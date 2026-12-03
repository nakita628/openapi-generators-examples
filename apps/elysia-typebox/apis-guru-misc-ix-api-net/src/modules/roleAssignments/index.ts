import { Elysia } from 'elysia'
import {
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  RoleAssignmentSchema,
  RoleAssignmentPartialSchema,
  RoleAssignmentRequestSchema,
  RoleAssignmentRequestPartialSchema,
} from '../../components/schemas'
import { RoleAssignmentsModel } from './model'

export const roleAssignments = new Elysia()
  .model({
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    RoleAssignment: RoleAssignmentSchema,
    RoleAssignmentPartial: RoleAssignmentPartialSchema,
    RoleAssignmentRequest: RoleAssignmentRequestSchema,
    RoleAssignmentRequestPartial: RoleAssignmentRequestPartialSchema,
  })
  .get('/role-assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoleAssignmentsModel.role_assignments_listQuery,
    response: {
      200: RoleAssignmentsModel.role_assignments_listResponse200,
      400: RoleAssignmentsModel.role_assignments_listResponse400,
      401: RoleAssignmentsModel.role_assignments_listResponse401,
      403: RoleAssignmentsModel.role_assignments_listResponse403,
    },
    detail: {
      tags: ['role-assignments'],
      description: 'List all role assignments for a contact.',
      operationId: 'role_assignments_list',
    },
  })
  .post('/role-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RoleAssignmentRequest',
    response: {
      201: 'RoleAssignment',
      400: RoleAssignmentsModel.role_assignments_createResponse400,
      401: RoleAssignmentsModel.role_assignments_createResponse401,
      403: RoleAssignmentsModel.role_assignments_createResponse403,
    },
    detail: {
      tags: ['role-assignments'],
      description:
        'Assign a `Role` to a `Contact`.\n\nThe contact needs to have all fields filled, which the\nrole requires. If this is not the case a `400`\n`UnableToFulfill` will be returned.',
      operationId: 'role_assignments_create',
    },
  })
  .get('/role-assignments/:assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoleAssignmentsModel.role_assignments_readParams,
    response: {
      200: 'RoleAssignment',
      401: RoleAssignmentsModel.role_assignments_readResponse401,
      403: RoleAssignmentsModel.role_assignments_readResponse403,
      404: RoleAssignmentsModel.role_assignments_readResponse404,
    },
    detail: {
      tags: ['role-assignments'],
      description: 'Get a role assignment for a contact.',
      operationId: 'role_assignments_read',
    },
  })
  .delete('/role-assignments/:assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoleAssignmentsModel.role_assignments_destroyParams,
    response: {
      200: 'RoleAssignment',
      400: RoleAssignmentsModel.role_assignments_destroyResponse400,
      401: RoleAssignmentsModel.role_assignments_destroyResponse401,
      403: RoleAssignmentsModel.role_assignments_destroyResponse403,
      404: RoleAssignmentsModel.role_assignments_destroyResponse404,
    },
    detail: {
      tags: ['role-assignments'],
      description:
        'Remove a role assignment from a contact.\n\nIf the contact is still in use with a given role required,\nthis will yield an `UnableToFulfill` error.',
      operationId: 'role_assignments_destroy',
    },
  })
