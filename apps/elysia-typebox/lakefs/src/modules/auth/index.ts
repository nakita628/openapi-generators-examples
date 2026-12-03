import { Elysia, t } from 'elysia'
import {
  AuthenticationTokenSchema,
  CredentialsSchema,
  CredentialsListSchema,
  CredentialsWithSecretSchema,
  ErrorSchema,
  ExternalLoginInformationSchema,
  ExternalPrincipalSchema,
  ExternalPrincipalCreationSchema,
  ExternalPrincipalListSchema,
  ExternalPrincipalSettingsSchema,
  GroupSchema,
  GroupCreationSchema,
  GroupListSchema,
  LoginInformationSchema,
  PaginationSchema,
  PolicySchema,
  PolicyConditionSchema,
  PolicyListSchema,
  StatementSchema,
  UserSchema,
  UserCreationSchema,
  UserListSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthenticationToken: AuthenticationTokenSchema,
    Credentials: CredentialsSchema,
    CredentialsList: CredentialsListSchema,
    CredentialsWithSecret: CredentialsWithSecretSchema,
    Error: ErrorSchema,
    ExternalLoginInformation: ExternalLoginInformationSchema,
    ExternalPrincipal: ExternalPrincipalSchema,
    ExternalPrincipalCreation: ExternalPrincipalCreationSchema,
    ExternalPrincipalList: ExternalPrincipalListSchema,
    ExternalPrincipalSettings: ExternalPrincipalSettingsSchema,
    Group: GroupSchema,
    GroupCreation: GroupCreationSchema,
    GroupList: GroupListSchema,
    LoginInformation: LoginInformationSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    PolicyCondition: PolicyConditionSchema,
    PolicyList: PolicyListSchema,
    Statement: StatementSchema,
    User: UserSchema,
    UserCreation: UserCreationSchema,
    UserList: UserListSchema,
  })
  .post('/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginInformation',
    response: {
      200: 'AuthenticationToken',
      400: 'Error',
      401: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'perform a login', operationId: 'login' },
  })
  .post('/auth/external/principal/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExternalLoginInformation',
    response: {
      200: 'AuthenticationToken',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['external', 'experimental', 'auth'],
      summary: 'perform a login using an external authenticator',
      operationId: 'externalPrincipalLogin',
    },
  })
  .get('/auth/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.listUsersQuery,
    response: { 200: 'UserList', 400: 'Error', 401: 'Error', 429: t.Void(), default: 'Error' },
    detail: { tags: ['auth'], summary: 'list users', operationId: 'listUsers' },
  })
  .post('/auth/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserCreation',
    response: {
      201: 'User',
      400: 'Error',
      401: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'create user', operationId: 'createUser' },
  })
  .get('/auth/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.getUserParams,
    response: {
      200: 'User',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'get user', operationId: 'getUser' },
  })
  .delete('/auth/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.deleteUserParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'delete user', operationId: 'deleteUser' },
  })
  .get('/auth/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.listGroupsQuery,
    response: { 200: 'GroupList', 400: 'Error', 401: 'Error', 429: t.Void(), default: 'Error' },
    detail: { tags: ['auth'], summary: 'list groups', operationId: 'listGroups' },
  })
  .post('/auth/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupCreation',
    response: {
      201: 'Group',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'create group', operationId: 'createGroup' },
  })
  .get('/auth/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.getGroupParams,
    response: {
      200: 'Group',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'get group', operationId: 'getGroup' },
  })
  .delete('/auth/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.deleteGroupParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'delete group', operationId: 'deleteGroup' },
  })
  .get('/auth/policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.listPoliciesQuery,
    response: { 200: 'PolicyList', 400: 'Error', 401: 'Error', 429: t.Void(), default: 'Error' },
    detail: { tags: ['auth'], summary: 'list policies', operationId: 'listPolicies' },
  })
  .post('/auth/policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Policy',
    response: {
      201: 'Policy',
      400: 'Error',
      401: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'create policy', operationId: 'createPolicy' },
  })
  .get('/auth/policies/:policyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.getPolicyParams,
    response: {
      200: 'Policy',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'get policy', operationId: 'getPolicy' },
  })
  .put('/auth/policies/:policyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.updatePolicyParams,
    body: 'Policy',
    response: {
      200: 'Policy',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'update policy', operationId: 'updatePolicy' },
  })
  .delete('/auth/policies/:policyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.deletePolicyParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'delete policy', operationId: 'deletePolicy' },
  })
  .get('/auth/groups/:groupId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.listGroupMembersParams,
    query: AuthModel.listGroupMembersQuery,
    response: { 200: 'UserList', 400: 'Error', 401: 'Error', 429: t.Void(), default: 'Error' },
    detail: { tags: ['auth'], summary: 'list group members', operationId: 'listGroupMembers' },
  })
  .put('/auth/groups/:groupId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.addGroupMembershipParams,
    response: {
      201: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'add group membership', operationId: 'addGroupMembership' },
  })
  .delete('/auth/groups/:groupId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.deleteGroupMembershipParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'delete group membership',
      operationId: 'deleteGroupMembership',
    },
  })
  .get('/auth/users/:userId/credentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.listUserCredentialsParams,
    query: AuthModel.listUserCredentialsQuery,
    response: {
      200: 'CredentialsList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'list user credentials',
      operationId: 'listUserCredentials',
    },
  })
  .post('/auth/users/:userId/credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.createCredentialsParams,
    response: {
      201: 'CredentialsWithSecret',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'create credentials', operationId: 'createCredentials' },
  })
  .get('/auth/users/:userId/credentials/:accessKeyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.getCredentialsParams,
    response: {
      200: 'Credentials',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'get credentials', operationId: 'getCredentials' },
  })
  .delete('/auth/users/:userId/credentials/:accessKeyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.deleteCredentialsParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'delete credentials', operationId: 'deleteCredentials' },
  })
  .get('/auth/users/:userId/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.listUserGroupsParams,
    query: AuthModel.listUserGroupsQuery,
    response: {
      200: 'GroupList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'list user groups', operationId: 'listUserGroups' },
  })
  .get('/auth/users/:userId/policies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.listUserPoliciesParams,
    query: AuthModel.listUserPoliciesQuery,
    response: {
      200: 'PolicyList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'list user policies', operationId: 'listUserPolicies' },
  })
  .put('/auth/users/:userId/policies/:policyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.attachPolicyToUserParams,
    response: {
      201: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'attach policy to user', operationId: 'attachPolicyToUser' },
  })
  .delete('/auth/users/:userId/policies/:policyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.detachPolicyFromUserParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'detach policy from user',
      operationId: 'detachPolicyFromUser',
    },
  })
  .post('/auth/users/:userId/external/principals', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.createUserExternalPrincipalParams,
    query: AuthModel.createUserExternalPrincipalQuery,
    body: 'ExternalPrincipalCreation',
    response: {
      201: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth', 'external', 'experimental'],
      summary: 'attach external principal to user',
      operationId: 'createUserExternalPrincipal',
    },
  })
  .delete('/auth/users/:userId/external/principals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.deleteUserExternalPrincipalParams,
    query: AuthModel.deleteUserExternalPrincipalQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth', 'external', 'experimental'],
      summary: 'delete external principal from user',
      operationId: 'deleteUserExternalPrincipal',
    },
  })
  .get('/auth/users/:userId/external/principals/ls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.listUserExternalPrincipalsParams,
    query: AuthModel.listUserExternalPrincipalsQuery,
    response: {
      200: 'ExternalPrincipalList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth', 'external', 'experimental'],
      summary: 'list user external policies attached to a user',
      operationId: 'listUserExternalPrincipals',
    },
  })
  .get('/auth/external/principals', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.getExternalPrincipalQuery,
    response: {
      200: 'ExternalPrincipal',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth', 'external', 'experimental'],
      summary: 'describe external principal by id',
      operationId: 'getExternalPrincipal',
    },
  })
  .get('/auth/groups/:groupId/policies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.listGroupPoliciesParams,
    query: AuthModel.listGroupPoliciesQuery,
    response: {
      200: 'PolicyList',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: { tags: ['auth'], summary: 'list group policies', operationId: 'listGroupPolicies' },
  })
  .put('/auth/groups/:groupId/policies/:policyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.attachPolicyToGroupParams,
    response: {
      201: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'attach policy to group',
      operationId: 'attachPolicyToGroup',
    },
  })
  .delete('/auth/groups/:groupId/policies/:policyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.detachPolicyFromGroupParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'detach policy from group',
      operationId: 'detachPolicyFromGroup',
    },
  })
