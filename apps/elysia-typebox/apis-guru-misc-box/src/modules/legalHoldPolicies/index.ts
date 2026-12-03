import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  LegalHoldPoliciesSchema,
  LegalHoldPolicySchema,
  LegalHoldPolicyMiniSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { LegalHoldPoliciesModel } from './model'

export const legalHoldPolicies = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    LegalHoldPolicies: LegalHoldPoliciesSchema,
    LegalHoldPolicy: LegalHoldPolicySchema,
    LegalHoldPolicyMini: LegalHoldPolicyMiniSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/legal_hold_policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: LegalHoldPoliciesModel.get_legal_hold_policiesQuery,
    response: { 200: 'LegalHoldPolicies', default: 'ClientError' },
    detail: {
      tags: ['Legal hold policies'],
      summary: 'List all legal hold policies',
      description: 'Retrieves a list of legal hold policies that belong to\nan enterprise.',
      operationId: 'get_legal_hold_policies',
    },
  })
  .post('/legal_hold_policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: LegalHoldPoliciesModel.post_legal_hold_policiesBody,
    response: {
      201: 'LegalHoldPolicy',
      400: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Legal hold policies'],
      summary: 'Create legal hold policy',
      description: 'Create a new legal hold policy.',
      operationId: 'post_legal_hold_policies',
    },
  })
  .get('/legal_hold_policies/:legal_hold_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalHoldPoliciesModel.get_legal_hold_policies_idParams,
    response: { 200: 'LegalHoldPolicy', default: 'ClientError' },
    detail: {
      tags: ['Legal hold policies'],
      summary: 'Get legal hold policy',
      description: 'Retrieve a legal hold policy.',
      operationId: 'get_legal_hold_policies_id',
    },
  })
  .put('/legal_hold_policies/:legal_hold_policy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalHoldPoliciesModel.put_legal_hold_policies_idParams,
    body: LegalHoldPoliciesModel.put_legal_hold_policies_idBody,
    response: { 200: 'LegalHoldPolicy', 409: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Legal hold policies'],
      summary: 'Update legal hold policy',
      description: 'Update legal hold policy.',
      operationId: 'put_legal_hold_policies_id',
    },
  })
  .delete('/legal_hold_policies/:legal_hold_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalHoldPoliciesModel.delete_legal_hold_policies_idParams,
    response: { 202: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Legal hold policies'],
      summary: 'Remove legal hold policy',
      description:
        'Delete an existing legal hold policy.\n\nThis is an asynchronous process. The policy will not be\nfully deleted yet when the response returns.',
      operationId: 'delete_legal_hold_policies_id',
    },
  })
