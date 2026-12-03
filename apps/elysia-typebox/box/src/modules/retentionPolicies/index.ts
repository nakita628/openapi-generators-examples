import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  RetentionPoliciesSchema,
  RetentionPolicySchema,
  RetentionPolicyBaseSchema,
  RetentionPolicyMiniSchema,
  RetentionPolicyAssignmentSchema,
  RetentionPolicyAssignmentsSchema,
  RetentionPolicyMaxExtensionLengthRequestSchema,
  RetentionPolicyMaxExtensionLengthResponseSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { RetentionPoliciesModel } from './model'

export const retentionPolicies = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    RetentionPolicies: RetentionPoliciesSchema,
    RetentionPolicy: RetentionPolicySchema,
    RetentionPolicyBase: RetentionPolicyBaseSchema,
    RetentionPolicyMini: RetentionPolicyMiniSchema,
    RetentionPolicyAssignment: RetentionPolicyAssignmentSchema,
    RetentionPolicyAssignments: RetentionPolicyAssignmentsSchema,
    RetentionPolicyMaxExtensionLengthRequest: RetentionPolicyMaxExtensionLengthRequestSchema,
    RetentionPolicyMaxExtensionLengthResponse: RetentionPolicyMaxExtensionLengthResponseSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/retention_policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: RetentionPoliciesModel.get_retention_policiesQuery,
    response: {
      200: 'RetentionPolicies',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Retention policies'],
      summary: 'List retention policies',
      description: 'Retrieves all of the retention policies for an enterprise.',
      operationId: 'get_retention_policies',
    },
  })
  .post('/retention_policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: RetentionPoliciesModel.post_retention_policiesBody,
    response: {
      201: 'RetentionPolicy',
      400: 'ClientError',
      403: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Retention policies'],
      summary: 'Create retention policy',
      description: 'Creates a retention policy.',
      operationId: 'post_retention_policies',
    },
  })
  .get('/retention_policies/:retention_policy_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RetentionPoliciesModel.get_retention_policies_idParams,
    query: RetentionPoliciesModel.get_retention_policies_idQuery,
    response: { 200: 'RetentionPolicy', default: 'ClientError' },
    detail: {
      tags: ['Retention policies'],
      summary: 'Get retention policy',
      description: 'Retrieves a retention policy.',
      operationId: 'get_retention_policies_id',
    },
  })
  .put('/retention_policies/:retention_policy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RetentionPoliciesModel.put_retention_policies_idParams,
    body: RetentionPoliciesModel.put_retention_policies_idBody,
    response: {
      200: 'RetentionPolicy',
      400: 'ClientError',
      403: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Retention policies'],
      summary: 'Update retention policy',
      description: 'Updates a retention policy.',
      operationId: 'put_retention_policies_id',
    },
  })
  .delete('/retention_policies/:retention_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RetentionPoliciesModel.delete_retention_policies_idParams,
    response: { 204: t.Void(), 403: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Retention policies'],
      summary: 'Delete retention policy',
      description: 'Permanently deletes a retention policy.',
      operationId: 'delete_retention_policies_id',
    },
  })
  .get('/retention_policies/:retention_policy_id/assignments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RetentionPoliciesModel.get_retention_policies_id_assignmentsParams,
    query: RetentionPoliciesModel.get_retention_policies_id_assignmentsQuery,
    response: { 200: 'RetentionPolicyAssignments', 400: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Retention policy assignments'],
      summary: 'List retention policy assignments',
      description:
        'Returns a list of all retention policy assignments associated with a specified\nretention policy.',
      operationId: 'get_retention_policies_id_assignments',
    },
  })
