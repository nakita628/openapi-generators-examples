import { Elysia, t } from 'elysia'
import {
  ApiErrorResponseSchema,
  ImageRefSchema,
  ImageSelectionRuleSchema,
  MappingRuleSchema,
  PolicySchema,
  PolicyBundleSchema,
  PolicyBundleListSchema,
  PolicyBundleRecordSchema,
  PolicyRuleSchema,
  WhitelistSchema,
  WhitelistItemSchema,
} from '../../components/schemas'
import { PoliciesModel } from './model'

export const policies = new Elysia()
  .model({
    ApiErrorResponse: ApiErrorResponseSchema,
    ImageRef: ImageRefSchema,
    ImageSelectionRule: ImageSelectionRuleSchema,
    MappingRule: MappingRuleSchema,
    Policy: PolicySchema,
    PolicyBundle: PolicyBundleSchema,
    PolicyBundleList: PolicyBundleListSchema,
    PolicyBundleRecord: PolicyBundleRecordSchema,
    PolicyRule: PolicyRuleSchema,
    Whitelist: WhitelistSchema,
    WhitelistItem: WhitelistItemSchema,
  })
  .get('/policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.list_policiesQuery,
    headers: PoliciesModel.list_policiesHeaders,
    response: { 200: 'PolicyBundleList' },
    detail: {
      tags: ['Policies'],
      summary: 'List policies',
      description: 'List all saved policy bundles',
      operationId: 'list_policies',
    },
  })
  .post('/policies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PoliciesModel.add_policyHeaders,
    body: 'PolicyBundle',
    response: { 200: 'PolicyBundleRecord', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Policies'],
      summary: 'Add a new policy',
      description: 'Adds a new policy bundle to the system',
      operationId: 'add_policy',
    },
  })
  .get('/policies/:policyId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.get_policyParams,
    query: PoliciesModel.get_policyQuery,
    headers: PoliciesModel.get_policyHeaders,
    response: { 200: 'PolicyBundleList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Policies'],
      summary: 'Get specific policy',
      description: 'Get the policy bundle content',
      operationId: 'get_policy',
    },
  })
  .put('/policies/:policyId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.update_policyParams,
    query: PoliciesModel.update_policyQuery,
    headers: PoliciesModel.update_policyHeaders,
    body: 'PolicyBundleRecord',
    response: { 200: 'PolicyBundleList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Policies'],
      summary: 'Update policy',
      description: 'Update/replace and existing policy',
      operationId: 'update_policy',
    },
  })
  .delete('/policies/:policyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.delete_policyParams,
    headers: PoliciesModel.delete_policyHeaders,
    response: { 200: t.Void(), 404: 'ApiErrorResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Policies'],
      summary: 'Delete policy',
      description: 'Delete the specified policy',
      operationId: 'delete_policy',
    },
  })
