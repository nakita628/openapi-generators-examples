import { Elysia, t } from 'elysia'
import {
  ACLPolicySchema,
  ACLPolicyListStubSchema,
  ACLTokenSchema,
  ACLTokenListStubSchema,
  ACLTokenRoleLinkSchema,
  JobACLSchema,
  OneTimeTokenSchema,
  OneTimeTokenExchangeRequestSchema,
} from '../../components/schemas'
import { AclModel } from './model'

export const acl = new Elysia()
  .model({
    ACLPolicy: ACLPolicySchema,
    ACLPolicyListStub: ACLPolicyListStubSchema,
    ACLToken: ACLTokenSchema,
    ACLTokenListStub: ACLTokenListStubSchema,
    ACLTokenRoleLink: ACLTokenRoleLinkSchema,
    JobACL: JobACLSchema,
    OneTimeToken: OneTimeTokenSchema,
    OneTimeTokenExchangeRequest: OneTimeTokenExchangeRequestSchema,
  })
  .post('/acl/bootstrap', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AclModel.PostACLBootstrapQuery,
    headers: AclModel.PostACLBootstrapHeaders,
    response: { 200: 'ACLToken', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'PostACLBootstrap', security: [{ 'X-Nomad-Token': [] }] },
  })
  .get('/acl/policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AclModel.GetACLPoliciesQuery,
    headers: AclModel.GetACLPoliciesHeaders,
    response: {
      200: AclModel.GetACLPoliciesResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['ACL'], operationId: 'GetACLPolicies', security: [{ 'X-Nomad-Token': [] }] },
  })
  .get('/acl/policy/:policyName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AclModel.GetACLPolicyParams,
    query: AclModel.GetACLPolicyQuery,
    headers: AclModel.GetACLPolicyHeaders,
    response: { 200: 'ACLPolicy', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'GetACLPolicy', security: [{ 'X-Nomad-Token': [] }] },
  })
  .post('/acl/policy/:policyName', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: AclModel.PostACLPolicyParams,
    query: AclModel.PostACLPolicyQuery,
    headers: AclModel.PostACLPolicyHeaders,
    body: 'ACLPolicy',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'PostACLPolicy', security: [{ 'X-Nomad-Token': [] }] },
  })
  .delete('/acl/policy/:policyName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AclModel.DeleteACLPolicyParams,
    query: AclModel.DeleteACLPolicyQuery,
    headers: AclModel.DeleteACLPolicyHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'DeleteACLPolicy', security: [{ 'X-Nomad-Token': [] }] },
  })
  .get('/acl/token', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AclModel.GetACLTokenSelfQuery,
    headers: AclModel.GetACLTokenSelfHeaders,
    response: { 200: 'ACLToken', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'GetACLTokenSelf', security: [{ 'X-Nomad-Token': [] }] },
  })
  .get('/acl/token/:tokenAccessor', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AclModel.GetACLTokenParams,
    query: AclModel.GetACLTokenQuery,
    headers: AclModel.GetACLTokenHeaders,
    response: { 200: 'ACLToken', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'GetACLToken', security: [{ 'X-Nomad-Token': [] }] },
  })
  .post('/acl/token/:tokenAccessor', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: AclModel.PostACLTokenParams,
    query: AclModel.PostACLTokenQuery,
    headers: AclModel.PostACLTokenHeaders,
    body: 'ACLToken',
    response: { 200: 'ACLToken', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'PostACLToken', security: [{ 'X-Nomad-Token': [] }] },
  })
  .delete('/acl/token/:tokenAccessor', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AclModel.DeleteACLTokenParams,
    query: AclModel.DeleteACLTokenQuery,
    headers: AclModel.DeleteACLTokenHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['ACL'], operationId: 'DeleteACLToken', security: [{ 'X-Nomad-Token': [] }] },
  })
  .post('/acl/token/onetime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AclModel.PostACLTokenOnetimeQuery,
    headers: AclModel.PostACLTokenOnetimeHeaders,
    response: { 200: 'OneTimeToken', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ACL'],
      operationId: 'PostACLTokenOnetime',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/acl/token/onetime/exchange', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: AclModel.PostACLTokenOnetimeExchangeQuery,
    headers: AclModel.PostACLTokenOnetimeExchangeHeaders,
    body: 'OneTimeTokenExchangeRequest',
    response: { 200: 'ACLToken', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ACL'],
      operationId: 'PostACLTokenOnetimeExchange',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/acl/tokens', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AclModel.GetACLTokensQuery,
    headers: AclModel.GetACLTokensHeaders,
    response: {
      200: AclModel.GetACLTokensResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['ACL'], operationId: 'GetACLTokens', security: [{ 'X-Nomad-Token': [] }] },
  })
