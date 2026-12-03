import { Elysia, t } from 'elysia'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  PolicySaveRequestSchema,
  StatementGetResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    EvaluatePolicyRequest: EvaluatePolicyRequestSchema,
    PolicyActionGetResponse: PolicyActionGetResponseSchema,
    PolicyGetResponse: PolicyGetResponseSchema,
    PolicySaveRequest: PolicySaveRequestSchema,
    StatementGetResponse: StatementGetResponseSchema,
  })
  .post('/api/policy-engine/evaluate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.Policy_EvaluateHeaders,
    body: 'EvaluatePolicyRequest',
    response: { 200: ApiModel.Policy_EvaluateResponse200 },
    detail: {
      tags: ['Policy'],
      summary: 'Evaluate Policies',
      description:
        'This endpoint consults all policies and checks the ones that satisfy the request body’s conditions.',
      operationId: 'Policy_Evaluate',
    },
  })
  .get('/api/policy-engine/policies', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.Policy_ListHeaders,
    response: { 200: ApiModel.Policy_ListResponse200 },
    detail: {
      tags: ['Policy'],
      summary: 'Get Policy List',
      description:
        'Retrieves a list of all policies in the account and general information of each policy.',
      operationId: 'Policy_List',
    },
  })
  .get('/api/policy-engine/policies/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Policy_GetParams,
    headers: ApiModel.Policy_GetHeaders,
    response: { 200: ApiModel.Policy_GetResponse200 },
    detail: {
      tags: ['Policy'],
      summary: 'Get Policy by ID',
      description: 'Retrieves general information of a policy by its ID.',
      operationId: 'Policy_Get',
    },
  })
  .put('/api/policy-engine/policies/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiPolicyEnginePoliciesByIdParams,
    headers: ApiModel.putApiPolicyEnginePoliciesByIdHeaders,
    body: 'PolicySaveRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Policy'],
      summary: 'Update Policy',
      description: 'Updates an existing policy at your account.',
      operationId: 'putApiPolicyEnginePoliciesById',
    },
  })
  .post('/api/policy-engine/policies/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Policy_CreateOrUpdateParams,
    headers: ApiModel.Policy_CreateOrUpdateHeaders,
    body: 'PolicySaveRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Policy'],
      summary: 'Create Policy',
      description: 'Creates a new policy from scratch.',
      operationId: 'Policy_CreateOrUpdate',
    },
  })
  .delete('/api/policy-engine/policies/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Policy_DeleteParams,
    headers: ApiModel.Policy_DeleteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Policy'],
      summary: 'Delete Policy by ID',
      description: 'Deletes a specific policy of the account by its ID.',
      operationId: 'Policy_Delete',
    },
  })
