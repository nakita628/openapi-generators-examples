import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RbacRoleCompactSchema,
  RbacRoleRequestSchema,
  RbacRoleResponseSchema,
  RbacRoleUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        workspace: 'string',
        'archived?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'offset',
            'path',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'uri',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': type(RbacRoleCompactSchema).array(), 'next_page?': NextPageSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'workspace',
            'workspace.name',
          ),
        ).array(),
        'data?': RbacRoleRequestSchema,
      }),
    )
    .output(type({ 'data?': RbacRoleResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleGid: t.procedure
    .input(
      type({
        role_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'workspace',
            'workspace.name',
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': RbacRoleResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRolesRoleGid: t.procedure
    .input(
      type({
        role_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'base_role_type',
            'creation_time',
            'description',
            'is_standard_role',
            'modified_at',
            'name',
            'permissions',
            'permissions.allowed_guest_invites',
            'permissions.assign_roles',
            'permissions.create_and_edit_ai_automations',
            'permissions.create_and_edit_ai_teammates',
            'permissions.create_app_authorization',
            'permissions.create_global_custom_fields',
            'permissions.create_goal',
            'permissions.create_pat_authorization',
            'permissions.create_portfolio',
            'permissions.create_project',
            'permissions.create_read_only_link',
            'permissions.create_team',
            'permissions.download_mobile_attachments',
            'permissions.export_project_data',
            'permissions.import_data',
            'permissions.manage_roles',
            'permissions.proactive_ai',
            'permissions.share_goal_with_domain',
            'permissions.share_portfolios_with_org',
            'permissions.share_teams_with_org',
            'permissions.standard_ai',
            'permissions.task_deletion_policy',
            'permissions.upload_attachments',
            'permissions.view_public_teams',
            'permissions.view_shared_with_org_portfolios',
            'permissions.view_shared_with_org_projects',
            'permissions.view_shared_with_org_tasks',
            'workspace',
            'workspace.name',
          ),
        ).array(),
        'data?': RbacRoleUpdateRequestSchema,
      }),
    )
    .output(type({ 'data?': RbacRoleResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleGid: t.procedure
    .input(type({ role_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
