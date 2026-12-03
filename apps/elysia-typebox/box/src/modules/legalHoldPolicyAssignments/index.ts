import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FileVersionsOnHoldSchema,
  FilesOnHoldSchema,
  LegalHoldPolicyMiniSchema,
  LegalHoldPolicyAssignedItemSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentBaseSchema,
  LegalHoldPolicyAssignmentFilterFieldSchema,
  LegalHoldPolicyAssignmentsSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { LegalHoldPolicyAssignmentsModel } from './model'

export const legalHoldPolicyAssignments = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersion: FileVersionSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FileVersionsOnHold: FileVersionsOnHoldSchema,
    FilesOnHold: FilesOnHoldSchema,
    LegalHoldPolicyMini: LegalHoldPolicyMiniSchema,
    LegalHoldPolicyAssignedItem: LegalHoldPolicyAssignedItemSchema,
    LegalHoldPolicyAssignment: LegalHoldPolicyAssignmentSchema,
    LegalHoldPolicyAssignmentBase: LegalHoldPolicyAssignmentBaseSchema,
    LegalHoldPolicyAssignmentFilterField: LegalHoldPolicyAssignmentFilterFieldSchema,
    LegalHoldPolicyAssignments: LegalHoldPolicyAssignmentsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/legal_hold_policy_assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: LegalHoldPolicyAssignmentsModel.get_legal_hold_policy_assignmentsQuery,
    response: { 200: 'LegalHoldPolicyAssignments', default: 'ClientError' },
    detail: {
      tags: ['Legal hold policy assignments'],
      summary: 'List legal hold policy assignments',
      description: 'Retrieves a list of items a legal hold policy has been assigned to.',
      operationId: 'get_legal_hold_policy_assignments',
    },
  })
  .post('/legal_hold_policy_assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: LegalHoldPolicyAssignmentsModel.post_legal_hold_policy_assignmentsBody,
    response: { 201: 'LegalHoldPolicyAssignment', default: 'ClientError' },
    detail: {
      tags: ['Legal hold policy assignments'],
      summary: 'Assign legal hold policy',
      description:
        'Assign a legal hold to an item type of: file, file version, folder, user, ownership, interactions, or metadata template.',
      operationId: 'post_legal_hold_policy_assignments',
    },
  })
  .get('/legal_hold_policy_assignments/:legal_hold_policy_assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalHoldPolicyAssignmentsModel.get_legal_hold_policy_assignments_idParams,
    response: { 200: 'LegalHoldPolicyAssignment', default: 'ClientError' },
    detail: {
      tags: ['Legal hold policy assignments'],
      summary: 'Get legal hold policy assignment',
      description: 'Retrieve a legal hold policy assignment.',
      operationId: 'get_legal_hold_policy_assignments_id',
    },
  })
  .delete('/legal_hold_policy_assignments/:legal_hold_policy_assignment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalHoldPolicyAssignmentsModel.delete_legal_hold_policy_assignments_idParams,
    response: { 202: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Legal hold policy assignments'],
      summary: 'Unassign legal hold policy',
      description:
        'Remove a legal hold from an item.\n\nThis is an asynchronous process. The policy will not be\nfully removed yet when the response returns.',
      operationId: 'delete_legal_hold_policy_assignments_id',
    },
  })
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/files_on_hold',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        LegalHoldPolicyAssignmentsModel.get_legal_hold_policy_assignments_id_files_on_holdParams,
      query:
        LegalHoldPolicyAssignmentsModel.get_legal_hold_policy_assignments_id_files_on_holdQuery,
      response: { 200: 'FilesOnHold', default: 'ClientError' },
      detail: {
        tags: ['Legal hold policy assignments'],
        summary: 'List files with current file versions for legal hold policy assignment',
        description:
          'Get a list of files with current file versions for a legal hold\nassignment.\n\nIn some cases you may want to get previous file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/file_versions_on_hold`\nAPI instead to return any previous versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions held for this policy ID. Instead, this API will only return the\nlatest file version held in the newly developed architecture. The `GET\n/file_version_legal_holds` API can be used to fetch current and past versions\nof files held within the legacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
        operationId: 'get_legal_hold_policy_assignments_id_files_on_hold',
      },
    },
  )
  .get(
    '/legal_hold_policy_assignments/:legal_hold_policy_assignment_id/file_versions_on_hold',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        LegalHoldPolicyAssignmentsModel.get_legal_hold_policy_assignments_id_file_versions_on_holdParams,
      query:
        LegalHoldPolicyAssignmentsModel.get_legal_hold_policy_assignments_id_file_versions_on_holdQuery,
      response: { 200: 'FileVersionsOnHold', default: 'ClientError' },
      detail: {
        tags: ['Legal hold policy assignments'],
        summary: 'List previous file versions for legal hold policy assignment',
        description:
          'Get a list of previous file versions for a legal hold\nassignment.\n\nIn some cases you may only need the latest file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/files_on_hold` API\ninstead to return any current (latest) versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all files\nheld for this policy ID. Instead, this API will only return past file versions\nheld in the newly developed architecture. The `GET /file_version_legal_holds`\nAPI can be used to fetch current and past versions of files held within the\nlegacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
        operationId: 'get_legal_hold_policy_assignments_id_file_versions_on_hold',
      },
    },
  )
