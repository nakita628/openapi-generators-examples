import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeyOptionsSchema,
  APIKeySchema,
  AgentSchema,
  CredentialOptionsSchema,
  CredentialSchema,
  EventSchema,
  GroupMappingSchema,
  GroupPostSchema,
  GroupPutSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  ScanTemplateOptionsSchema,
  ScanTemplateSchema,
  SiteSchema,
  TaskSchema,
  UserInviteOptionsSchema,
  UserOptionsSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountAgents: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(AgentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCredentials: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(CredentialSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCredentials: t.procedure
    .input(CredentialOptionsSchema)
    .output(CredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCredentialsCredentialId: t.procedure
    .input(type({ credential_id: 'string.uuid' }))
    .output(CredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCredentialsCredentialId: t.procedure
    .input(type({ credential_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEventsJson: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEventsJsonl: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGroups: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountGroups: t.procedure.input(GroupPutSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountGroups: t.procedure.input(GroupPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountGroupsGroupId: t.procedure.input(type({ group_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountGroupsGroupId: t.procedure.input(type({ group_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountKeys: t.procedure.output(type(APIKeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountKeys: t.procedure
    .input(APIKeyOptionsSchema)
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountKeysKeyId: t.procedure.input(type({ key_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountKeysKeyId: t.procedure.input(type({ key_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountKeysKeyIdRotate: t.procedure
    .input(type({ key_id: 'string.uuid' }))
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountLicense: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountOrgs: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountOrgs: t.procedure
    .input(OrgOptionsSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountOrgsOrgId: t.procedure.input(type({ org_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountOrgsOrgId: t.procedure.input(type({ org_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountOrgsOrgId: t.procedure
    .input(
      type({
        org_id: 'string.uuid',
        'description?': 'string',
        'expiration_assets_offline?': 'string',
        'expiration_assets_stale?': 'string',
        'expiration_scans?': 'string',
        'export_token?': 'string',
        'name?': 'string',
        'parent_id?': 'string.uuid',
        'project?': 'string',
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountOrgsOrgIdExportToken: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountOrgsOrgIdExportTokenRotate: t.procedure
    .input(type({ org_id: 'string.uuid' }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSites: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(SiteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSsoGroups: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountSsoGroups: t.procedure.input(GroupMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountSsoGroups: t.procedure.input(GroupMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountSsoGroupsGroupMappingId: t.procedure
    .input(type({ group_mapping_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSsoGroupsGroupMappingId: t.procedure
    .input(type({ group_mapping_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasks: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(TaskSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasksTemplates: t.procedure
    .input(type({ 'search?': 'string' }))
    .output(type(ScanTemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountTasksTemplates: t.procedure
    .input(ScanTemplateSchema)
    .output(ScanTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTasksTemplates: t.procedure
    .input(ScanTemplateOptionsSchema)
    .output(ScanTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasksTemplatesScanTemplateId: t.procedure
    .input(type({ scan_template_id: 'string.uuid' }))
    .output(ScanTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountTasksTemplatesScanTemplateId: t.procedure
    .input(type({ scan_template_id: 'string.uuid' }))
    .output(ScanTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountUsers: t.procedure.output(type(UserSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountUsers: t.procedure
    .input(UserOptionsSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountUsersInvite: t.procedure
    .input(UserInviteOptionsSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountUsersUserId: t.procedure.input(type({ user_id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountUsersUserId: t.procedure.input(type({ user_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountUsersUserId: t.procedure
    .input(
      type({
        user_id: 'string.uuid',
        'client_admin?': 'boolean',
        'email?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'org_default_role?': 'string',
        'org_roles?': 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetLockout: t.procedure
    .input(type({ user_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetMFA: t.procedure
    .input(type({ user_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetPassword: t.procedure
    .input(type({ user_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
