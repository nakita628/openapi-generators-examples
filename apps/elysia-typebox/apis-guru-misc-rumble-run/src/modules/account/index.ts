import { Elysia, t } from 'elysia'
import {
  APIKeySchema,
  APIKeyOptionsSchema,
  AWSCredentialFieldsSchema,
  AgentSchema,
  AzureClientSecretCredentialFieldsSchema,
  AzureUsernamePasswordCredentialFieldsSchema,
  CensysCredentialFieldsSchema,
  CredentialSchema,
  CredentialFieldsSchema,
  CredentialOptionsSchema,
  CrowdstrikeCredentialFieldsSchema,
  EventSchema,
  GroupMappingSchema,
  GroupPostSchema,
  GroupPutSchema,
  MiradoreCredentialFieldsSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  SNMPv2CommunitiesCredentialFieldsSchema,
  SNMPv3CredentialFieldsSchema,
  ScanTemplateSchema,
  ScanTemplateOptionsSchema,
  SiteSchema,
  TaskSchema,
  UserSchema,
  UserInviteOptionsSchema,
  UserOptionsSchema,
  VMwareCredentialFieldsSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    APIKey: APIKeySchema,
    APIKeyOptions: APIKeyOptionsSchema,
    AWSCredentialFields: AWSCredentialFieldsSchema,
    Agent: AgentSchema,
    AzureClientSecretCredentialFields: AzureClientSecretCredentialFieldsSchema,
    AzureUsernamePasswordCredentialFields: AzureUsernamePasswordCredentialFieldsSchema,
    CensysCredentialFields: CensysCredentialFieldsSchema,
    Credential: CredentialSchema,
    CredentialFields: CredentialFieldsSchema,
    CredentialOptions: CredentialOptionsSchema,
    CrowdstrikeCredentialFields: CrowdstrikeCredentialFieldsSchema,
    Event: EventSchema,
    GroupMapping: GroupMappingSchema,
    GroupPost: GroupPostSchema,
    GroupPut: GroupPutSchema,
    MiradoreCredentialFields: MiradoreCredentialFieldsSchema,
    OrgOptions: OrgOptionsSchema,
    Organization: OrganizationSchema,
    SNMPv2CommunitiesCredentialFields: SNMPv2CommunitiesCredentialFieldsSchema,
    SNMPv3CredentialFields: SNMPv3CredentialFieldsSchema,
    ScanTemplate: ScanTemplateSchema,
    ScanTemplateOptions: ScanTemplateOptionsSchema,
    Site: SiteSchema,
    Task: TaskSchema,
    User: UserSchema,
    UserInviteOptions: UserInviteOptionsSchema,
    UserOptions: UserOptionsSchema,
    VMwareCredentialFields: VMwareCredentialFieldsSchema,
  })
  .get('/account/agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountAgentsQuery,
    response: { 200: AccountModel.getAccountAgentsResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all agents across all organizations',
      operationId: 'getAccountAgents',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/credentials', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountCredentialsQuery,
    response: { 200: AccountModel.getAccountCredentialsResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all account credentials',
      operationId: 'getAccountCredentials',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CredentialOptions',
    response: { 200: 'Credential', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new credential',
      operationId: 'createAccountCredential',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/credentials/:credential_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountCredentialParams,
    response: { 200: 'Credential', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get credential details',
      operationId: 'getAccountCredential',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/credentials/:credential_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removeAccountCredentialParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Remove this credential',
      operationId: 'removeAccountCredential',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/events.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.exportEventsJSONQuery,
    response: { 200: AccountModel.exportEventsJSONResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'System event log as JSON',
      operationId: 'exportEventsJSON',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/events.jsonl', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.exportEventsJSONLQuery,
    response: { 200: AccountModel.exportEventsJSONLResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'System event log as JSON line-delimited',
      operationId: 'exportEventsJSONL',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all groups',
      operationId: 'getAccountGroups',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupPut',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Update an existing group',
      operationId: 'updateAccountGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/account/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupPost',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new group',
      operationId: 'createAccountGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountGroupParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get group details',
      operationId: 'getAccountGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removeAccountGroupParams,
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Remove this group',
      operationId: 'removeAccountGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: AccountModel.getAccountKeysResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all active API keys',
      operationId: 'getAccountKeys',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIKeyOptions',
    response: { 200: 'APIKey', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new key',
      operationId: 'createAccountKey',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountKeyParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get key details',
      operationId: 'getAccountKey',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removeAccountKeyParams,
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Remove this key',
      operationId: 'removeAccountKey',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/account/keys/:key_id/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.rotateAccountKeyParams,
    response: { 200: 'APIKey', 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Rotates the key secret',
      operationId: 'rotateAccountKey',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/license', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get license details',
      operationId: 'getAccountLicense',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/orgs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountOrganizationsQuery,
    response: { 200: AccountModel.getAccountOrganizationsResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all organization details',
      operationId: 'getAccountOrganizations',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/orgs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrgOptions',
    response: { 200: 'Organization', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new organization',
      operationId: 'createAccountOrganization',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/orgs/:org_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountOrganizationParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get organization details',
      operationId: 'getAccountOrganization',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/orgs/:org_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removeAccountOrganizationParams,
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Remove this organization',
      operationId: 'removeAccountOrganization',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/account/orgs/:org_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.updateAccountOrganizationParams,
    body: 'OrgOptions',
    response: { 200: 'Organization', 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Update organization details',
      operationId: 'updateAccountOrganization',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/orgs/:org_id/exportToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.deleteAccountOrganizationExportTokenParams,
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Removes the export token from the specified organization',
      operationId: 'deleteAccountOrganizationExportToken',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/account/orgs/:org_id/exportToken/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.rotateAccountOrganizationExportTokenParams,
    response: { 200: 'Organization', 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Rotates the organization export token and returns the updated organization',
      operationId: 'rotateAccountOrganizationExportToken',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountSitesQuery,
    response: { 200: AccountModel.getAccountSitesResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all sites details across all organizations',
      operationId: 'getAccountSites',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/sso/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all SSO group mappings',
      operationId: 'getAccountGroupMappings',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/sso/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupMapping',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Update an existing SSO group mapping',
      operationId: 'updateAccountGroupMapping',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/account/sso/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupMapping',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new SSO group mapping',
      operationId: 'createAccountGroupMapping',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/sso/groups/:group_mapping_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountGroupMappingParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get SSO group mapping details',
      operationId: 'getAccountGroupMapping',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/sso/groups/:group_mapping_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removeAccountGroupMappingParams,
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Remove this SSO group mapping',
      operationId: 'removeAccountGroupMapping',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountTasksQuery,
    response: { 200: AccountModel.getAccountTasksResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all task details across all organizations (up to 1000)',
      operationId: 'getAccountTasks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/tasks/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountScanTemplatesQuery,
    response: {
      200: AccountModel.getAccountScanTemplatesResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Account'],
      summary: 'Get all scan templates across all organizations (up to 1000)',
      operationId: 'getAccountScanTemplates',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/tasks/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScanTemplate',
    response: { 200: 'ScanTemplate', 400: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Update scan template',
      operationId: 'updateAccountScanTemplate',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/account/tasks/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScanTemplateOptions',
    response: { 200: 'ScanTemplate', 400: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new scan template',
      operationId: 'createAccountScanTemplate',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/tasks/templates/:scan_template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountScanTemplateParams,
    response: { 200: 'ScanTemplate', 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get scan template details',
      operationId: 'getAccountScanTemplate',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/tasks/templates/:scan_template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removeAccountScanTemplateParams,
    response: { 200: 'ScanTemplate', 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Remove scan template',
      operationId: 'removeAccountScanTemplate',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/users', () => { throw new Error('Not implemented') }, {
    response: { 200: AccountModel.getAccountUsersResponse200, 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get all users',
      operationId: 'getAccountUsers',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserOptions',
    response: { 200: 'User', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new user account',
      operationId: 'createAccountUser',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/account/users/invite', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserInviteOptions',
    response: { 200: 'User', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new user account and send an email invite',
      operationId: 'createAccountUserInvite',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/account/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.getAccountUserParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get user details',
      operationId: 'getAccountUser',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/account/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.removeAccountUserParams,
    response: { 204: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Remove this user',
      operationId: 'removeAccountUser',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/account/users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountModel.updateAccountUserParams,
    body: 'UserOptions',
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: "Update a user's details",
      operationId: 'updateAccountUser',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/account/users/:user_id/resetLockout', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.resetAccountUserLockoutParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: "Resets the user's lockout status",
      operationId: 'resetAccountUserLockout',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/account/users/:user_id/resetMFA', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.resetAccountUserMFAParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: "Resets the user's MFA tokens",
      operationId: 'resetAccountUserMFA',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/account/users/:user_id/resetPassword', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.resetAccountUserPasswordParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Sends the user a password reset email',
      operationId: 'resetAccountUserPassword',
      security: [{ bearerAuth: [] }],
    },
  })
