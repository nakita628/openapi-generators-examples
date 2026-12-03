import { Hono } from 'hono'
import {
  getAccountAgentsHandler,
  getAccountCredentialsHandler,
  putAccountCredentialsHandler,
  getAccountCredentialsCredentialIdHandler,
  deleteAccountCredentialsCredentialIdHandler,
  getAccountEventsJsonHandler,
  getAccountEventsJsonlHandler,
  getAccountGroupsHandler,
  putAccountGroupsHandler,
  postAccountGroupsHandler,
  getAccountGroupsGroupIdHandler,
  deleteAccountGroupsGroupIdHandler,
  getAccountKeysHandler,
  putAccountKeysHandler,
  getAccountKeysKeyIdHandler,
  deleteAccountKeysKeyIdHandler,
  patchAccountKeysKeyIdRotateHandler,
  getAccountLicenseHandler,
  getAccountOrgsHandler,
  putAccountOrgsHandler,
  getAccountOrgsOrgIdHandler,
  deleteAccountOrgsOrgIdHandler,
  patchAccountOrgsOrgIdHandler,
  deleteAccountOrgsOrgIdExportTokenHandler,
  patchAccountOrgsOrgIdExportTokenRotateHandler,
  getAccountSitesHandler,
  getAccountSsoGroupsHandler,
  putAccountSsoGroupsHandler,
  postAccountSsoGroupsHandler,
  getAccountSsoGroupsGroupMappingIdHandler,
  deleteAccountSsoGroupsGroupMappingIdHandler,
  getAccountTasksHandler,
  getAccountTasksTemplatesHandler,
  putAccountTasksTemplatesHandler,
  postAccountTasksTemplatesHandler,
  getAccountTasksTemplatesScanTemplateIdHandler,
  deleteAccountTasksTemplatesScanTemplateIdHandler,
  getAccountUsersHandler,
  putAccountUsersHandler,
  putAccountUsersInviteHandler,
  getAccountUsersUserIdHandler,
  deleteAccountUsersUserIdHandler,
  patchAccountUsersUserIdHandler,
  patchAccountUsersUserIdResetLockoutHandler,
  patchAccountUsersUserIdResetMFAHandler,
  patchAccountUsersUserIdResetPasswordHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account/agents',
    getAccountAgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/credentials',
    getAccountCredentialsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/credentials',
    putAccountCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/credentials/:credential_id',
    getAccountCredentialsCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/credentials/:credential_id',
    deleteAccountCredentialsCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/events.json',
    getAccountEventsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/events.jsonl',
    getAccountEventsJsonlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/groups',
    getAccountGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/groups',
    putAccountGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/groups',
    postAccountGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/groups/:group_id',
    getAccountGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/groups/:group_id',
    deleteAccountGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/keys',
    getAccountKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/keys',
    putAccountKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/keys/:key_id',
    getAccountKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/keys/:key_id',
    deleteAccountKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/keys/:key_id/rotate',
    patchAccountKeysKeyIdRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/license',
    getAccountLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/orgs',
    getAccountOrgsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/orgs',
    putAccountOrgsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/orgs/:org_id',
    getAccountOrgsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/orgs/:org_id',
    deleteAccountOrgsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/orgs/:org_id',
    patchAccountOrgsOrgIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/orgs/:org_id/exportToken',
    deleteAccountOrgsOrgIdExportTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/orgs/:org_id/exportToken/rotate',
    patchAccountOrgsOrgIdExportTokenRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/sites',
    getAccountSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/sso/groups',
    getAccountSsoGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/sso/groups',
    putAccountSsoGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/sso/groups',
    postAccountSsoGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/sso/groups/:group_mapping_id',
    getAccountSsoGroupsGroupMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/sso/groups/:group_mapping_id',
    deleteAccountSsoGroupsGroupMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/tasks',
    getAccountTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/tasks/templates',
    getAccountTasksTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/tasks/templates',
    putAccountTasksTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/tasks/templates',
    postAccountTasksTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/tasks/templates/:scan_template_id',
    getAccountTasksTemplatesScanTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/tasks/templates/:scan_template_id',
    deleteAccountTasksTemplatesScanTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/users',
    getAccountUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/users',
    putAccountUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/users/invite',
    putAccountUsersInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/users/:user_id',
    getAccountUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/users/:user_id',
    deleteAccountUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/users/:user_id',
    patchAccountUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/users/:user_id/resetLockout',
    patchAccountUsersUserIdResetLockoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/users/:user_id/resetMFA',
    patchAccountUsersUserIdResetMFAHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/users/:user_id/resetPassword',
    patchAccountUsersUserIdResetPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
