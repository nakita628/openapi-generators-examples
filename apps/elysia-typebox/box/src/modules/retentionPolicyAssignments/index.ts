import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FilesUnderRetentionSchema,
  RetentionPolicyBaseSchema,
  RetentionPolicyMiniSchema,
  RetentionPolicyAssignmentSchema,
  RetentionPolicyMaxExtensionLengthResponseSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { RetentionPolicyAssignmentsModel } from './model'

export const retentionPolicyAssignments = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FilesUnderRetention: FilesUnderRetentionSchema,
    RetentionPolicyBase: RetentionPolicyBaseSchema,
    RetentionPolicyMini: RetentionPolicyMiniSchema,
    RetentionPolicyAssignment: RetentionPolicyAssignmentSchema,
    RetentionPolicyMaxExtensionLengthResponse: RetentionPolicyMaxExtensionLengthResponseSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .post('/retention_policy_assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: RetentionPolicyAssignmentsModel.post_retention_policy_assignmentsBody,
    response: {
      201: 'RetentionPolicyAssignment',
      400: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Retention policy assignments'],
      summary: 'Assign retention policy',
      description: 'Assigns a retention policy to an item.',
      operationId: 'post_retention_policy_assignments',
    },
  })
  .get('/retention_policy_assignments/:retention_policy_assignment_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RetentionPolicyAssignmentsModel.get_retention_policy_assignments_idParams,
    query: RetentionPolicyAssignmentsModel.get_retention_policy_assignments_idQuery,
    response: { 200: 'RetentionPolicyAssignment', default: 'ClientError' },
    detail: {
      tags: ['Retention policy assignments'],
      summary: 'Get retention policy assignment',
      description: 'Retrieves a retention policy assignment.',
      operationId: 'get_retention_policy_assignments_id',
    },
  })
  .delete('/retention_policy_assignments/:retention_policy_assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RetentionPolicyAssignmentsModel.delete_retention_policy_assignments_idParams,
    response: { 204: t.Void(), 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Retention policy assignments'],
      summary: 'Remove retention policy assignment',
      description: 'Removes a retention policy assignment\napplied to content.',
      operationId: 'delete_retention_policy_assignments_id',
    },
  })
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/files_under_retention',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RetentionPolicyAssignmentsModel.get_retention_policy_assignments_id_files_under_retentionParams,
      query:
        RetentionPolicyAssignmentsModel.get_retention_policy_assignments_id_files_under_retentionQuery,
      response: { 200: 'FilesUnderRetention', 400: 'ClientError', default: 'ClientError' },
      detail: {
        tags: ['Retention policy assignments'],
        summary: 'Get files under retention',
        description: 'Returns a list of files under retention for a retention policy assignment.',
        operationId: 'get_retention_policy_assignments_id_files_under_retention',
      },
    },
  )
  .get(
    '/retention_policy_assignments/:retention_policy_assignment_id/file_versions_under_retention',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        RetentionPolicyAssignmentsModel.get_retention_policy_assignments_id_file_versions_under_retentionParams,
      query:
        RetentionPolicyAssignmentsModel.get_retention_policy_assignments_id_file_versions_under_retentionQuery,
      response: { 200: 'FilesUnderRetention', 400: 'ClientError', default: 'ClientError' },
      detail: {
        tags: ['Retention policy assignments'],
        summary: 'Get file versions under retention',
        description:
          'Returns a list of file versions under retention for a retention policy\nassignment.',
        operationId: 'get_retention_policy_assignments_id_file_versions_under_retention',
      },
    },
  )
