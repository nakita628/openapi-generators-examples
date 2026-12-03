import { Hono } from 'hono'
import {
  postAuthLoginHandler,
  postAuthExternalPrincipalLoginHandler,
  getAuthUsersHandler,
  postAuthUsersHandler,
  getAuthUsersUserIdHandler,
  deleteAuthUsersUserIdHandler,
  getAuthGroupsHandler,
  postAuthGroupsHandler,
  getAuthGroupsGroupIdHandler,
  deleteAuthGroupsGroupIdHandler,
  getAuthPoliciesHandler,
  postAuthPoliciesHandler,
  getAuthPoliciesPolicyIdHandler,
  putAuthPoliciesPolicyIdHandler,
  deleteAuthPoliciesPolicyIdHandler,
  getAuthGroupsGroupIdMembersHandler,
  putAuthGroupsGroupIdMembersUserIdHandler,
  deleteAuthGroupsGroupIdMembersUserIdHandler,
  getAuthUsersUserIdCredentialsHandler,
  postAuthUsersUserIdCredentialsHandler,
  getAuthUsersUserIdCredentialsAccessKeyIdHandler,
  deleteAuthUsersUserIdCredentialsAccessKeyIdHandler,
  getAuthUsersUserIdGroupsHandler,
  getAuthUsersUserIdPoliciesHandler,
  putAuthUsersUserIdPoliciesPolicyIdHandler,
  deleteAuthUsersUserIdPoliciesPolicyIdHandler,
  postAuthUsersUserIdExternalPrincipalsHandler,
  deleteAuthUsersUserIdExternalPrincipalsHandler,
  getAuthUsersUserIdExternalPrincipalsLsHandler,
  getAuthExternalPrincipalsHandler,
  getAuthGroupsGroupIdPoliciesHandler,
  putAuthGroupsGroupIdPoliciesPolicyIdHandler,
  deleteAuthGroupsGroupIdPoliciesPolicyIdHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    postAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/external/principal/login',
    postAuthExternalPrincipalLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/users',
    getAuthUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/users',
    postAuthUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/users/:userId',
    getAuthUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/users/:userId',
    deleteAuthUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/groups',
    getAuthGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/groups',
    postAuthGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/groups/:groupId',
    getAuthGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/groups/:groupId',
    deleteAuthGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/policies',
    getAuthPoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/policies',
    postAuthPoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/policies/:policyId',
    getAuthPoliciesPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/policies/:policyId',
    putAuthPoliciesPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/policies/:policyId',
    deleteAuthPoliciesPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/groups/:groupId/members',
    getAuthGroupsGroupIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/groups/:groupId/members/:userId',
    putAuthGroupsGroupIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/groups/:groupId/members/:userId',
    deleteAuthGroupsGroupIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/users/:userId/credentials',
    getAuthUsersUserIdCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/users/:userId/credentials',
    postAuthUsersUserIdCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/users/:userId/credentials/:accessKeyId',
    getAuthUsersUserIdCredentialsAccessKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/users/:userId/credentials/:accessKeyId',
    deleteAuthUsersUserIdCredentialsAccessKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/users/:userId/groups',
    getAuthUsersUserIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/users/:userId/policies',
    getAuthUsersUserIdPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/users/:userId/policies/:policyId',
    putAuthUsersUserIdPoliciesPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/users/:userId/policies/:policyId',
    deleteAuthUsersUserIdPoliciesPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/users/:userId/external/principals',
    postAuthUsersUserIdExternalPrincipalsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/users/:userId/external/principals',
    deleteAuthUsersUserIdExternalPrincipalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/users/:userId/external/principals/ls',
    getAuthUsersUserIdExternalPrincipalsLsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/external/principals',
    getAuthExternalPrincipalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/groups/:groupId/policies',
    getAuthGroupsGroupIdPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/groups/:groupId/policies/:policyId',
    putAuthGroupsGroupIdPoliciesPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/groups/:groupId/policies/:policyId',
    deleteAuthGroupsGroupIdPoliciesPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
