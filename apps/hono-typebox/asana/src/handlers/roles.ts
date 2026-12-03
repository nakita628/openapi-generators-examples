import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RbacRoleRequestSchema, RbacRoleUpdateRequestSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        workspace: Type.String(),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('base_role_type'),
              Type.Literal('creation_time'),
              Type.Literal('description'),
              Type.Literal('is_standard_role'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('permissions'),
              Type.Literal('permissions.allowed_guest_invites'),
              Type.Literal('permissions.assign_roles'),
              Type.Literal('permissions.create_and_edit_ai_automations'),
              Type.Literal('permissions.create_and_edit_ai_teammates'),
              Type.Literal('permissions.create_app_authorization'),
              Type.Literal('permissions.create_global_custom_fields'),
              Type.Literal('permissions.create_goal'),
              Type.Literal('permissions.create_pat_authorization'),
              Type.Literal('permissions.create_portfolio'),
              Type.Literal('permissions.create_project'),
              Type.Literal('permissions.create_read_only_link'),
              Type.Literal('permissions.create_team'),
              Type.Literal('permissions.download_mobile_attachments'),
              Type.Literal('permissions.export_project_data'),
              Type.Literal('permissions.import_data'),
              Type.Literal('permissions.manage_roles'),
              Type.Literal('permissions.proactive_ai'),
              Type.Literal('permissions.share_goal_with_domain'),
              Type.Literal('permissions.share_portfolios_with_org'),
              Type.Literal('permissions.share_teams_with_org'),
              Type.Literal('permissions.standard_ai'),
              Type.Literal('permissions.task_deletion_policy'),
              Type.Literal('permissions.upload_attachments'),
              Type.Literal('permissions.view_public_teams'),
              Type.Literal('permissions.view_shared_with_org_portfolios'),
              Type.Literal('permissions.view_shared_with_org_projects'),
              Type.Literal('permissions.view_shared_with_org_tasks'),
              Type.Literal('uri'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('base_role_type'),
              Type.Literal('creation_time'),
              Type.Literal('description'),
              Type.Literal('is_standard_role'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permissions'),
              Type.Literal('permissions.allowed_guest_invites'),
              Type.Literal('permissions.assign_roles'),
              Type.Literal('permissions.create_and_edit_ai_automations'),
              Type.Literal('permissions.create_and_edit_ai_teammates'),
              Type.Literal('permissions.create_app_authorization'),
              Type.Literal('permissions.create_global_custom_fields'),
              Type.Literal('permissions.create_goal'),
              Type.Literal('permissions.create_pat_authorization'),
              Type.Literal('permissions.create_portfolio'),
              Type.Literal('permissions.create_project'),
              Type.Literal('permissions.create_read_only_link'),
              Type.Literal('permissions.create_team'),
              Type.Literal('permissions.download_mobile_attachments'),
              Type.Literal('permissions.export_project_data'),
              Type.Literal('permissions.import_data'),
              Type.Literal('permissions.manage_roles'),
              Type.Literal('permissions.proactive_ai'),
              Type.Literal('permissions.share_goal_with_domain'),
              Type.Literal('permissions.share_portfolios_with_org'),
              Type.Literal('permissions.share_teams_with_org'),
              Type.Literal('permissions.standard_ai'),
              Type.Literal('permissions.task_deletion_policy'),
              Type.Literal('permissions.upload_attachments'),
              Type.Literal('permissions.view_public_teams'),
              Type.Literal('permissions.view_shared_with_org_portfolios'),
              Type.Literal('permissions.view_shared_with_org_projects'),
              Type.Literal('permissions.view_shared_with_org_tasks'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(RbacRoleRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_gid',
    tbValidator('param', Type.Object({ role_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('base_role_type'),
              Type.Literal('creation_time'),
              Type.Literal('description'),
              Type.Literal('is_standard_role'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permissions'),
              Type.Literal('permissions.allowed_guest_invites'),
              Type.Literal('permissions.assign_roles'),
              Type.Literal('permissions.create_and_edit_ai_automations'),
              Type.Literal('permissions.create_and_edit_ai_teammates'),
              Type.Literal('permissions.create_app_authorization'),
              Type.Literal('permissions.create_global_custom_fields'),
              Type.Literal('permissions.create_goal'),
              Type.Literal('permissions.create_pat_authorization'),
              Type.Literal('permissions.create_portfolio'),
              Type.Literal('permissions.create_project'),
              Type.Literal('permissions.create_read_only_link'),
              Type.Literal('permissions.create_team'),
              Type.Literal('permissions.download_mobile_attachments'),
              Type.Literal('permissions.export_project_data'),
              Type.Literal('permissions.import_data'),
              Type.Literal('permissions.manage_roles'),
              Type.Literal('permissions.proactive_ai'),
              Type.Literal('permissions.share_goal_with_domain'),
              Type.Literal('permissions.share_portfolios_with_org'),
              Type.Literal('permissions.share_teams_with_org'),
              Type.Literal('permissions.standard_ai'),
              Type.Literal('permissions.task_deletion_policy'),
              Type.Literal('permissions.upload_attachments'),
              Type.Literal('permissions.view_public_teams'),
              Type.Literal('permissions.view_shared_with_org_portfolios'),
              Type.Literal('permissions.view_shared_with_org_projects'),
              Type.Literal('permissions.view_shared_with_org_tasks'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/roles/:role_gid',
    tbValidator('param', Type.Object({ role_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('base_role_type'),
              Type.Literal('creation_time'),
              Type.Literal('description'),
              Type.Literal('is_standard_role'),
              Type.Literal('modified_at'),
              Type.Literal('name'),
              Type.Literal('permissions'),
              Type.Literal('permissions.allowed_guest_invites'),
              Type.Literal('permissions.assign_roles'),
              Type.Literal('permissions.create_and_edit_ai_automations'),
              Type.Literal('permissions.create_and_edit_ai_teammates'),
              Type.Literal('permissions.create_app_authorization'),
              Type.Literal('permissions.create_global_custom_fields'),
              Type.Literal('permissions.create_goal'),
              Type.Literal('permissions.create_pat_authorization'),
              Type.Literal('permissions.create_portfolio'),
              Type.Literal('permissions.create_project'),
              Type.Literal('permissions.create_read_only_link'),
              Type.Literal('permissions.create_team'),
              Type.Literal('permissions.download_mobile_attachments'),
              Type.Literal('permissions.export_project_data'),
              Type.Literal('permissions.import_data'),
              Type.Literal('permissions.manage_roles'),
              Type.Literal('permissions.proactive_ai'),
              Type.Literal('permissions.share_goal_with_domain'),
              Type.Literal('permissions.share_portfolios_with_org'),
              Type.Literal('permissions.share_teams_with_org'),
              Type.Literal('permissions.standard_ai'),
              Type.Literal('permissions.task_deletion_policy'),
              Type.Literal('permissions.upload_attachments'),
              Type.Literal('permissions.view_public_teams'),
              Type.Literal('permissions.view_shared_with_org_portfolios'),
              Type.Literal('permissions.view_shared_with_org_projects'),
              Type.Literal('permissions.view_shared_with_org_tasks'),
              Type.Literal('workspace'),
              Type.Literal('workspace.name'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(RbacRoleUpdateRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_gid',
    tbValidator('param', Type.Object({ role_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
