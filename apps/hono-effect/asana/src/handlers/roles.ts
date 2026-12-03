import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { RbacRoleRequestSchema, RbacRoleUpdateRequestSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          workspace: Schema.String,
          archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RbacRoleRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_gid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/roles/:role_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_gid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RbacRoleUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_gid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_gid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
